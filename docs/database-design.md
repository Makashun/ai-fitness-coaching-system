# Database design

## Status

This is a conceptual relational design for the six requested entities. It is documentation only: no SQL schema, migration, credentials, or database connection has been added in Phase 1. MySQL implementation is planned for Phase 4, after field ranges, privacy requirements, and API behavior are agreed.

## Relationships

```mermaid
erDiagram
    users ||--o| user_profiles : has
    users ||--o{ health_indicators : records
    users ||--o{ recommendations : receives
    recommendations ||--o{ workout_plans : produces
    users ||--o{ progress_records : tracks
    workout_plans o|--o{ progress_records : referenced_by

    users {
        BIGINT user_id PK
        VARCHAR email UK
        VARCHAR password_hash
        DATETIME created_at
    }
    user_profiles {
        BIGINT user_id PK, FK
        SMALLINT age_years
        DECIMAL height_cm
        ENUM activity_level
        ENUM fitness_goal
    }
    health_indicators {
        BIGINT indicator_id PK
        BIGINT user_id FK
        ENUM indicator_type
        DECIMAL value
        DECIMAL secondary_value
        VARCHAR unit
        DATETIME measured_at
    }
    recommendations {
        BIGINT recommendation_id PK
        BIGINT user_id FK
        VARCHAR method_name
        VARCHAR method_version
        JSON input_snapshot
        JSON output_payload
        DATETIME generated_at
    }
    workout_plans {
        BIGINT workout_plan_id PK
        BIGINT recommendation_id FK
        VARCHAR exercise_category
        TINYINT sessions_per_week
        SMALLINT duration_minutes
        ENUM intensity
    }
    progress_records {
        BIGINT progress_record_id PK
        BIGINT user_id FK
        BIGINT workout_plan_id FK
        ENUM record_type
        DECIMAL value
        VARCHAR unit
        DATETIME recorded_at
    }
```

## Proposed tables and constraints

All identifiers should use `BIGINT UNSIGNED` primary keys. Use InnoDB, UTC timestamps, explicit foreign keys, and appropriate `NOT NULL` constraints. Add `CHECK` constraints where supported by the selected MySQL version and enforce the same rules in the API.

| Table | Proposed fields and constraints |
| --- | --- |
| `users` | `user_id`, normalized `email` (`VARCHAR(254)`, unique), `password_hash` (`VARCHAR(255)`), `created_at`, and `updated_at`. Store only a password hash from a vetted password-hashing implementation. |
| `user_profiles` | `user_id` as both primary key and FK to `users`; `age_years` (`SMALLINT`), `height_cm` (`DECIMAL(5,2)`), `activity_level` and `fitness_goal` from controlled values, timestamps. Height and age ranges must be established and checked before implementation. One profile per user. |
| `health_indicators` | `indicator_id`, `user_id`, `indicator_type`, `value` (`DECIMAL(8,2)`), nullable `secondary_value` for paired readings such as blood pressure, explicit `unit`, `measured_at`, and creation time. Each reading is optional and dated. BMI is calculated from height and weight, not represented as a user-supplied medical measurement. |
| `recommendations` | `recommendation_id`, `user_id`, method name/version, `input_snapshot` and `output_payload` as JSON, explanation text, and `generated_at`. Snapshots preserve the inputs and method provenance needed to reproduce and evaluate a result; do not place secrets or unnecessary health data in them. |
| `workout_plans` | `workout_plan_id`, `recommendation_id`, exercise category, `sessions_per_week`, `duration_minutes`, controlled intensity, plan details, and timestamps. Frequency and duration need bounded checks. A recommendation may yield one or more plans. |
| `progress_records` | `progress_record_id`, `user_id`, optional `workout_plan_id`, `record_type` (for example `weight` or `workout_completion`), value, unit, and `recorded_at`. Validate allowed type/unit combinations; weight is recorded in kg after unit conversion, and completion must not be misrepresented as a body measurement. |

### Measurement handling

- Store height in centimeters and weight in kilograms after validating the submitted unit and converting safely.
- Blood pressure is a paired systolic/diastolic reading in mmHg; a single `value` without its pairing is insufficient.
- Blood glucose and cholesterol can arrive in different unit systems. Store the explicit unit with each reading and normalize only through tested conversions.
- Body-fat percentage is a percentage. Visceral-fat scales can be device-specific; retain the device's stated unit/scale and do not imply values from different devices are comparable.
- BMI is `weight_kg / (height_m * height_m)`, derived only when valid height and weight are available. Record the calculation's input snapshot with recommendations if needed; do not invent missing inputs.

## Keys, indexes, and deletion

- Unique index on normalized `users.email`.
- `user_profiles.user_id` primary key and FK enforce one-to-one profile ownership.
- Index `health_indicators(user_id, indicator_type, measured_at)` for a user's measurement history.
- Index `recommendations(user_id, generated_at)` for recommendation history.
- Index `workout_plans(recommendation_id)` and `progress_records(user_id, recorded_at)`; index the optional `progress_records.workout_plan_id` FK.
- Foreign keys must prevent cross-user data access at the API layer as well as maintain referential integrity in MySQL.
- A future account-deletion flow should remove or anonymize dependent records consistently. Exact cascade/retention behavior is a privacy decision and must be documented before schema creation, not assumed by this proposal.

## Open design decisions

Finalize exact enumerations, age and measurement bounds, decimal precision, supported input units, treatment of historical profile changes, recommendation snapshot minimization, account deletion/retention rules, and whether progress history needs audit provenance. Confirm the MySQL version and migration tooling before writing executable DDL.
