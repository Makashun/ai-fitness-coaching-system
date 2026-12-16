# AI-Based Personal Fitness Coaching System

A research-oriented fitness coaching web application project for the UWE BSc (Hons) Information Technology Project. The intended system will provide general, non-medical exercise guidance based on a user's profile, optional health indicators, activity level, and fitness goal.

> **Project status:** Phase 1 — architecture and development scaffolding. Registration, profiles, recommendations, database integration, and trained machine-learning models are not implemented. No dataset has been selected and no training data or results have been fabricated.

## Research question

Can an AI-based recommendation system generate useful and personalised exercise recommendations from users' health indicators, physical characteristics, activity levels, and fitness goals?

## Planned capabilities

- User accounts and profile management
- Optional health measurements with explicit units and derived BMI
- Fitness goals: weight loss, muscle gain, general fitness, and endurance
- Exercise recommendations, workout plans, and progress tracking
- Investigation and evaluation of Decision Tree, Random Forest, and K-Nearest Neighbours (KNN)

The application is intended for general fitness guidance only. It will not diagnose, treat, or replace advice from a qualified health professional. Use fictional profiles for development and testing; do not commit real health records.

## Architecture

```text
React + Vite + Axios
        |
        v
Express REST API ------> MySQL
        |
        v
Python FastAPI -------> Recommendation engine
```

React communicates only with Express. Express will own application validation, authentication, and database access, and will call the AI service for recommendations. The AI service will not connect directly to MySQL. See [System architecture](docs/system-architecture.md), [Database design](docs/database-design.md), and [AI model design](docs/ai-model-design.md).

## Repository layout

```text
frontend/       React/Vite starter and frontend source areas
backend/        Express API starter and backend source areas
ai-model/       FastAPI health-check starter and future model areas
database/       Reserved for SQL schema and migrations (Phase 4)
docs/           Architecture, database, and AI research design
```

## Development setup

### Prerequisites

- Node.js 22.12 or later (Node 22 LTS recommended) and npm
- Python 3.12 or later
- Git

MySQL is not required for this Phase 1 scaffold. Database setup is planned for Phase 4. Use a separate terminal for each service.

### Install dependencies

```bash
cd frontend
npm install

cd ../backend
npm install

cd ../ai-model
python -m venv .venv
```

Activate the virtual environment before installing the Python service:

```bash
# macOS/Linux
source .venv/bin/activate

# Windows PowerShell
# .venv\Scripts\Activate.ps1

pip install -r requirements.txt
```

### Run the services

Start each service in its own terminal from the repository root:

```bash
cd backend && npm run dev
```

```bash
cd ai-model && .venv/bin/python -m uvicorn app.main:app --reload --port 8000
```

```bash
cd frontend && npm run dev
```

On Windows, start the AI service with `.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000` from PowerShell.

Open the frontend at <http://localhost:5173>. Service checks:

- Express: <http://localhost:3001/api/health>
- FastAPI: <http://localhost:8000/health>

The frontend development server proxies `/api` requests to Express. The current health-check endpoints only confirm that the starter services run; they do not imply that recommendation or persistence features are available.

## Research and safety notes

- No model is selected in advance. Dataset suitability and licensing must be investigated before training.
- Scikit-learn, Pandas, and NumPy are intentionally deferred until Phase 3 establishes the dataset and evaluation approach.
- If no suitable labelled dataset is found, document that limitation and use a clearly labelled rule-based baseline for the prototype instead of inventing data.
- Record measurement units, validate numeric input, and keep health indicators optional. BMI is derived from height and weight; it is not a diagnosis.
- Recommendations must avoid medical claims and unsafe exercise guidance. Include appropriate safety messaging and escalation to qualified professionals where needed.

## Development phases

1. Initial project setup and system architecture — current
2. Minimal, clearly labelled rule-based recommendation prototype
3. Dataset investigation and model evaluation
4. MySQL schema and persistence
5. Express application API
6. React user experience
7. Express-to-FastAPI recommendation integration
8. Testing and evaluation
9. Optional LLM coaching, only after the core system is evaluated

The sequence of some implementation work may be refined as requirements and research findings develop. Phase 1 does not implement the application features above.
