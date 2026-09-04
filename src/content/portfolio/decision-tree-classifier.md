---
title: "Production ML Lifecycle & Multi-Dataset Inference Service"
description: "An end-to-end machine learning system covering dataset preprocessing, model training, cross-validation evaluation, model serialization, containerization with Docker, and real-time inference with FastAPI."
category: "ML Systems & MLOps"
tags: ["Python", "FastAPI", "Docker", "Scikit-Learn", "MLOps", "Model Serving", "Pytest"]
pubDate: "2026-06-30"
image: "/portfolio/decision-tree-classifier.png"
githubUrl: "https://github.com/reschip/treedecision_e2e_multidataset"
liveUrl: "/portfolio/decision-tree-classifier/"
featured: true
order: 2
---

A production-grade machine learning system designed around the complete ML model lifecycle across three diverse benchmark domains (Wine Quality, WDBC Breast Cancer, and UCI Adult Income), unified behind a single containerized FastAPI service.

### Full ML Lifecycle Architecture
1. **Dataset Ingestion & EDA**: Exploratory data analysis, statistical distribution validation, and missing value imputation across structured tabular domains.
2. **Preprocessing & Feature Engineering**: Standardized scaling, one-hot encoding (OHE), and feature transformation pipelines encapsulated with Scikit-learn.
3. **Training & Hyperparameter Tuning**: Systematic model training with cost-complexity pruning (`ccp_alpha`), tree depth constraints, and Gini/Entropy comparison.
4. **Evaluation & Cross-Validation**: Comprehensive performance evaluation using multi-class metrics, confusion matrices, and ROC-AUC curves.
5. **Model Serialization**: Packaging trained models and preprocessing transformers into portable artifacts ready for deployment.
6. **Containerized Serving**: High-throughput FastAPI REST API with structured Pydantic schemas, health checks, model metadata endpoints, and automated tests.
7. **Production Deployment**: Docker and Docker Compose containerization for deterministic builds and zero-dependency cloud hosting.

