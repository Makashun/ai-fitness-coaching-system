# System architecture

## Status and scope

This is the Phase 1 logical architecture. The frontend, Express API, and FastAPI service currently have only minimal development health checks. Authentication, MySQL persistence, recommendation logic, and service-to-service recommendation calls are future work. No health data is currently collected or stored.

## Component view

```mermaid
flowchart LR
    U[User] -->|HTTPS in deployed system| FE[React frontend<br/>Vite + Axios]
    FE -->|JSON REST requests<br/>/api/*| API[Express REST API]
    API -->|Parameterized queries| DB[(MySQL)]
    API -->|Validated recommendation request| AI[Python FastAPI]
    AI --> ENG[Recommendation engine<br/>baseline first; ML only after research]
    ENG --> AI
    AI -->|Recommendation response| API
    API -->|JSON response| FE
```

The browser must never connect directly to MySQL or the AI service. Express is the application boundary: it will authenticate and authorize requests, validate application input, access MySQL, and call FastAPI when a recommendation is requested. FastAPI will accept only the data required for inference and will not query the database itself.

## Responsibility boundaries

| Component | Responsibility |
| --- | --- |
| React + Vite | Responsive user interface, client-side form feedback, and calls to Express through Axios. Client validation improves usability but is not a security boundary. |
| Express | REST API, authentication and authorization, server-side validation, persistence, and orchestration of recommendation requests. |
| MySQL | Durable user, profile, measurement, recommendation, workout-plan, and progress records. Database access is restricted to the backend. |
| FastAPI | Typed recommendation request/response contract and invocation of a documented baseline or evaluated model. No direct database access. |

## Request flow

1. A user action in React makes a JSON request to an Express route. During local development, Vite proxies `/api/*` to `http://localhost:3001`.
2. Express validates the authenticated user's access and the request shape, including measurement units and ranges.
3. Express reads or writes records through parameterized MySQL queries. For a recommendation, it sends only the required feature values and goal to FastAPI.
4. FastAPI validates the request, runs the configured recommendation method, and returns a structured result and explanation. The result is not a diagnosis.
5. Express checks and stores the recommendation and its provenance, then responds to React.

The future recommendation contract should carry age, derived BMI, activity level, fitness goal, and only the optional health indicators available for that user. Missing values must remain missing; neither service should invent measurements. The exact contract is to be finalized with the Phase 2 baseline and Phase 3 dataset findings.

## Development and deployment

The Phase 1 local setup uses three independent processes:

| Service | Local address | Health check |
| --- | --- | --- |
| Vite frontend | `http://localhost:5173` | Load the starter page |
| Express API | `http://localhost:3001` | `GET /api/health` |
| FastAPI service | `http://localhost:8000` | `GET /health` |

The Vite proxy avoids cross-origin configuration for the local frontend-to-Express call. Production transport must use HTTPS, private service networking, and secrets supplied through the deployment environment. MySQL should not be exposed publicly. Database credentials, signing keys, and real health records must not be committed.

## Security, privacy, and safety

- Treat profile and health measurements as sensitive personal data. Minimize collection, restrict access to the owning user, and define retention/deletion behavior before persistence is implemented.
- Hash passwords with an established password-hashing algorithm; never store plaintext passwords.
- Validate on the server, use parameterized SQL, and do not trust browser-supplied user IDs or recommendation values.
- Use fictional profiles for development, tests, screenshots, and demonstrations. Do not commit identifiable or real health records.
- Show a clear general-fitness-only notice. Do not diagnose or prescribe treatment; do not generate unsafe exercise instructions.
- Keep health indicators optional. Explain when missing information limits personalization instead of filling in a value.

## Decisions to resolve

- Authentication/session strategy and account recovery.
- Minimum supported user age, consent, retention, and account deletion policy.
- Exact REST routes, API versioning, and error format.
- MySQL migration and deployment strategy.
- Allowed units, validation ranges, and how device-specific visceral-fat readings are represented.
- Dataset, output labels, model selection, recommendation safety rules, and measurable evaluation criteria.
