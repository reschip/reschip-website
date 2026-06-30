---
title: "Decision Tree Classifier on Three Datasets"
description: "An analysis of Decision Tree classification performance across three benchmark datasets (Iris, Wine, and Breast Cancer), exploring pruning, hyperparameter tuning, and decision boundaries."
category: "AI & Machine Learning"
tags: ["Python", "Scikit-Learn", "Pandas", "Matplotlib"]
pubDate: "2026-06-30"
image: "/portfolio/decision-tree-classifier.png"
githubUrl: "https://github.com/reschip/decision-trees-benchmark"
liveUrl: "/portfolio/decision-tree-classifier/"
featured: true
order: 2
---

This project evaluates the performance, interpretability, and boundary decisions of the Decision Tree Classifier algorithm across three distinct benchmark datasets. It explores critical concepts like overfitting, cost-complexity pruning, and feature importance.

### Selected Datasets
1. **Iris Dataset**: A simple 3-class classification problem based on flower measurements.
2. **Wine Quality Dataset**: Multi-class classification based on chemical features of different wines.
3. **Breast Cancer Wisconsin Dataset**: High-dimensional binary classification to predict malignant or benign tumors.

### Key Insights
- **Hyperparameter Control**: Investigated the impact of `max_depth`, `min_samples_split`, and `criterion` (Gini vs. Entropy) on training time and generalization.
- **Cost-Complexity Pruning**: Visualized the alpha path (`ccp_alpha`) to prune deep trees, striking the optimal bias-variance trade-off.
- **Feature Importance**: Formulated feature importance rankings to understand which attributes contribute most to the classifications.
