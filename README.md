
## Live Deployments

| Component | URL |
|---|---|
| Frontend Web App | [Open Frontend](https://ticketrouter-el-pallavi-66c1-frontend.onrender.com) |
| Backend API (FastAPI) | [Open Backend](https://ticketrouter-el-pallavi-backend.onrender.com) |
| API Health Check | [Check API Health](https://ticketrouter-el-pallavi-backend.onrender.com/health) |
| API Documentation | [Swagger Docs](https://ticketrouter-el-pallavi-backend.onrender.com/docs) |
| MLflow Tracking UI | [Open MLflow](https://hurled-winter-sternum.ngrok-free.dev) |

> **Note:** The MLflow URL uses a temporary ngrok tunnel through Google Colab. It is accessible only while the Colab runtime and tunnel are active. Render free-tier services may take 30–60 seconds to wake up.




# TicketRouter – Intelligent Support Ticket Routing System

## Project Overview

TicketRouter is an intelligent customer support ticket classification and routing system. It uses a PyTorch-based FastText-style text classifier to automatically predict the appropriate support queue for customer tickets.

The project integrates machine learning, experiment tracking, data versioning, backend API development and a frontend dashboard.

## Project Features

- Automatic customer support ticket classification.
- Prediction across six support queues.
- AI prediction confidence score.
- FastAPI backend for ticket processing.
- Interactive frontend dashboard.
- DVC for data and model pipeline management.
- MLflow for experiment tracking.
- Automated testing using Pytest.

## Technology Stack

| Category | Technologies |
|---|---|
| Programming | Python, JavaScript |
| Machine Learning | PyTorch, FastText-style classifier |
| Data Processing | Pandas |
| Experiment Tracking | MLflow |
| Data Versioning | DVC |
| Backend | FastAPI |
| Frontend | React, Vite |
| Testing | Pytest, HTTPX |
| Development | Google Colab, Git, GitHub |

## Project Architecture

1. **Data Preparation:** Processes the ticket dataset and creates training, validation and testing data.
2. **Baseline Model:** Evaluates a TF-IDF and Logistic Regression baseline.
3. **Model Training:** Trains a FastText-style neural text classifier.
4. **Experiment Tracking:** Records model parameters, metrics and artifacts using MLflow.
5. **Data Versioning:** Uses DVC to manage pipeline stages and model artifacts.
6. **Backend API:** Uses FastAPI to receive tickets and return predictions.
7. **Frontend Dashboard:** Displays submitted tickets, support queues and analytics.

## Dataset

- Training records: 17,026
- Testing records: 4,257
- Number of support queues: 6

Support queues:
- Billing and Payments
- Customer Service
- IT Support
- Product Support
- Returns and Exchanges
- Technical Support

## Model Performance

| Model | Accuracy | Macro F1 |
|---|---:|---:|
| TF-IDF + Logistic Regression | 55.86% | 49.57% |
| FastText-style Classifier | 55.25% | 53.31% |

The FastText-style classifier achieved a higher Macro F1 score, while the baseline achieved slightly higher accuracy.

## Automated Testing

The project includes unit tests and API tests.

**Test results:** 11 tests passed.

## Application Demonstration

The application was executed using Google Colab.

Verified functionality:
- Customer ticket submission.
- Automatic support queue prediction.
- Prediction confidence display.
- Ticket ID generation.
- Dashboard ticket listing.
- Queue distribution and ticket statistics.

## Repository Structure

```text
Ticketrouter-EL-Pallavi-66C1-/
├── .github/
│   └── workflows/
├── app/
├── config/
├── data/
├── deploy/
├── docs/
├── frontend/
├── metrics/
├── monitoring/
├── scripts/
├── src/
├── tests/
├── .dvcignore
├── .gitignore
├── Dockerfile
├── TicketRouter_Recovery.ipynb
├── dvc.yaml
├── dvc.lock
├── params.yaml
├── pyproject.toml
├── reference_monitoring.csv
├── requirements.txt
├── requirements-serve.txt
└── requirements-monitor.txt
```

## Repository

[TicketRouter – Pallavi's GitHub Repository](https://github.com/survipallavigoud-20/Ticketrouter-EL-Pallavi-66C1-)

## Current Deployment Status

The application has been tested through Google Colab. Public hosting and permanent deployment links are not yet configured.

## Future Improvements

- Public cloud deployment.
- Model performance optimization.
- Data drift monitoring validation.
- CI/CD workflow verification and improvement.
- Model calibration and hyperparameter tuning.
