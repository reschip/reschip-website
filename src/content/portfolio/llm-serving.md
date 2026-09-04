---
title: "High-Throughput Model Serving & GPU Inference Infrastructure"
description: "Production-oriented model serving and deployment on Linux systems using vLLM and Ollama. Engineered high-concurrency inference pipelines, WebSocket endpoints, and containerized serving infrastructure."
category: "ML Systems & Model Serving"
tags: ["vLLM", "Ollama", "Linux", "FastAPI", "Docker", "GPU Inference", "Model Serving"]
pubDate: "2025-09-01"
image: "/portfolio/llm-serving.svg"
githubUrl: "https://github.com/reschip"
featured: true
order: 4
---

High-throughput, production-oriented deployment and inference serving infrastructure for open-weight foundation models on Linux-based GPU servers.

### Technical Scope & Architecture
- **Inference Engines & Serving Frameworks**: Deployed and configured vLLM and Ollama on Linux environments to achieve continuous batching, PagedAttention memory management, and high token-per-second throughput.
- **Serving Architecture**: Built production wrappers around inference engines using Python, FastAPI, and WebSockets to support real-time token streaming and asynchronous request handling.
- **Hardware & Resource Optimization**: Managed GPU memory allocation (KV cache tuning, tensor parallelism, quantization via AWQ/GPTQ/GGUF) and Linux system-level monitoring.
- **Environment Staging & Reliability**: Containerized model runners with Docker for reproducible staging and production deployments with automated health checks and graceful degradation.
