# syntax=docker/dockerfile:1

# =============================================================================
# PhishGuard AI – Dockerfile (Multi-stage Backend Build)
# =============================================================================

# -----------------------------------------------
# Stage 1: Python Base
# -----------------------------------------------
FROM python:3.11-slim AS base

LABEL maintainer="SUBRAHMANYA2726 <github.com/SUBRAHMANYA2726>"
LABEL description="PhishGuard AI – Intelligent Phishing Email Detection Platform"
LABEL version="1.0.0"
LABEL org.opencontainers.image.source="https://github.com/SUBRAHMANYA2726/phishguard-ai"
LABEL org.opencontainers.image.license="MIT"

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PYTHONPATH=/app \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1

# Install system dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Create non-root user for security
RUN groupadd -r phishguard && useradd -r -g phishguard phishguard

# -----------------------------------------------
# Stage 2: Dependencies
# -----------------------------------------------
FROM base AS dependencies

WORKDIR /app

# Copy and install Python dependencies
COPY requirements.txt .
RUN pip install --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

# -----------------------------------------------
# Stage 3: Build (Train Model)
# -----------------------------------------------
FROM dependencies AS build

WORKDIR /app

# Copy backend source
COPY backend/ ./backend/

# Train and serialize the ML model
RUN python backend/phishing_detector.py

# -----------------------------------------------
# Stage 4: Production Runtime
# -----------------------------------------------
FROM dependencies AS production

WORKDIR /app

# Copy backend application and trained model
COPY --from=build /app/backend/ ./backend/

# Create required directories
RUN mkdir -p uploads reports logs && \
    chown -R phishguard:phishguard /app

# Switch to non-root user
USER phishguard

# Expose Flask API port
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \
    CMD curl -f http://localhost:5000/api/status || exit 1

# Start Gunicorn production server
CMD ["python", "-m", "gunicorn", \
     "--workers", "4", \
     "--bind", "0.0.0.0:5000", \
     "--timeout", "120", \
     "--access-logfile", "-", \
     "--error-logfile", "-", \
     "backend.app:app"]
