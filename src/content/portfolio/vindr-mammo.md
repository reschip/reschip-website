---
title: "VinDr-Mammo: Deep Learning & Vision-Language Modeling for Mammography"
description: "Applied deep learning research and experimentation on high-resolution mammography imaging: dataset preprocessing, feature extraction, and vision-language model fine-tuning for BI-RADS assessment."
category: "Medical Imaging & Deep Learning"
tags: ["PyTorch", "Computer Vision", "Medical Imaging", "Hugging Face", "Deep Learning", "BI-RADS", "VLM"]
pubDate: "2026-07-28"
image: "/portfolio/vindr-mammo.svg"
githubUrl: "https://huggingface.co/reschip/Qwen3.5-VL-BIRADS"
liveUrl: "https://huggingface.co/reschip/Qwen3.5-VL-BIRADS"
featured: true
order: 1
---

An applied machine learning research project focused on medical computer vision and multi-modal deep learning for full-field digital mammography using the VinDr-Mammo dataset.

### Technical Scope & Methodology
- **Medical Imaging & Dataset Preprocessing**: Handled high-resolution digital mammograms, DICOM processing, intensity windowing/normalization, breast tissue segmentation, and multi-view orientation alignment (CC and MLO views).
- **Deep Learning & Feature Representation**: Investigated deep convolutional and vision-transformer architectures for localized lesion identification and tissue density classification.
- **Vision-Language Fine-Tuning**: Fine-tuned vision-language models (Qwen3.5-VL) using Unsloth and Hugging Face's TRL framework for automated BI-RADS clinical category prediction and radiological reasoning.
- **Model Quantization & Inference**: Produced quantized GGUF representations (`reschip/Qwen3.5-VL-BIRADS-GGUF`) for efficient low-memory CPU/GPU inference via llama.cpp.
- **Experimental Rigor**: Addressed severe class imbalance across BI-RADS assessment categories, evaluating models using stratified cross-validation, AUROC, sensitivity, and macro-F1 score.
