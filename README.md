# Plant-App 🌿

A botanical identification, soil moisture monitoring, and plant health diagnostics platform.

## Overview
`Plant-App` provides intelligent computer vision and telemetry tracking for indoor and agricultural plants. It leverages convolutional feature extraction and environmental sensor telemetry to monitor hydration levels, predict watering schedules, and diagnose foliar pathology.

## Architecture
- **Perception Pipeline**: Visual leaf segmentation and disease classification.
- **Diagnostics**: Multi-spectral hydration indices and growth rate tracking.
- **Analytics & Surface Modeling**: 3D soil moisture gradient interpolation and microclimate hazard heatmaps.

```mermaid
flowchart LR
    CAM["Leaf & Soil Image Input"] --> SEG["Segmentation & Color Calibration"]
    SEG --> CLF["Foliar Pathology Classifier"]
    SENS["Ambient & Moisture Telemetry"] --> HYD["Hydration Surface Model"]
    CLF --> DIAG["Care & Watering Schedule"]
    HYD --> DIAG
```

## Roadmap & Development Setup
1. **Stage 1 (Current)**: Architectural specification, visual benchmarks, and typed telemetry status contracts (`src/components/`).
2. **Stage 2 (Q2 2027)**: Interactive web/mobile PWA shell, species model integration, and live moisture alert thresholds.

## Visual Assets
- `assets/3d_surface.png`: 3D soil hydration surface interpolation
- `assets/performance_metrics.png`: Disease diagnostic model ROC-AUC and precision-recall metrics
- `assets/results_heatmap.png`: Thermal and moisture distribution heatmap
