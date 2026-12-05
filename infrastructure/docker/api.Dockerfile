FROM python:3.12.8-slim
WORKDIR /app
COPY pyproject.toml ./
COPY engine ./engine
COPY services ./services
RUN pip install --no-cache-dir .
RUN useradd --create-home --uid 10001 axiom && chown -R axiom:axiom /app
USER axiom
EXPOSE 8000
CMD ["uvicorn", "axiom_api.main:app", "--host", "0.0.0.0", "--port", "8000"]

