# AI model design and research plan

## Status and evidence boundary

No dataset has been selected or assessed for suitability, no model has been trained, and no performance results are claimed. This is a research plan, not evidence that any algorithm is effective for fitness coaching. The project must not fabricate records, labels, or evaluation results.

## Recommendation problem

The proposed inference inputs are age, BMI derived from valid height and weight, activity level, fitness goal, and any optional health indicators that are supported by the selected data and safety review. The proposed output includes exercise category, weekly frequency, intensity, a bounded workout plan, and a user-facing explanation.

A key research question is whether a suitable, ethically usable dataset contains meaningful target labels for those recommendations. Demographic or health measurements alone do not supply a valid label for a safe or effective exercise prescription. Recommendation targets need defensible provenance (for example, suitable expert-labelled or outcome-labelled data) and must represent the intended population. If this evidence is unavailable, the limitation must be stated and a clearly labelled rule-based baseline can be used for the initial prototype; it must not be presented as a trained AI model.

## Dataset investigation (Phase 3)

No dataset is currently claimed to be suitable. Investigate candidate datasets from documented research, academic repositories, and reputable open-data catalogs. For each candidate, record:

1. Source, version, collection method, license, permitted use, and any consent/privacy constraints.
2. Population, sample size, demographic coverage, and whether it represents intended users.
3. Feature definitions, measurement units, missingness, collection dates, and compatibility with age, BMI, activity, goal, and optional indicators.
4. Target label provenance and meaning: how exercise category, intensity, frequency, or outcomes were assigned.
5. Class balance, duplicates, data leakage risks, and whether participant-level separation is possible.
6. Safety limitations, bias risks, and suitability for general (not clinical) fitness guidance.

Maintain a dataset assessment log with sources and a reasoned accept/reject decision. Do not copy data into the repository unless its license permits it; use fictional profiles for tests. If no candidate meets the criteria, document the gap and proceed only with a rule-based baseline.

## Candidate models — no selection made

| Candidate | Potential strengths | Evaluation concerns |
| --- | --- | --- |
| Decision Tree | Interpretable split paths and comparatively simple explanation. | Can overfit; small changes in data may change the tree. Bound depth and evaluate stability. |
| Random Forest | Can capture nonlinear feature relationships and reduce variance relative to a single tree. | Less directly interpretable; feature importance is not causal evidence; larger model and more careful explanation required. |
| K-Nearest Neighbours (KNN) | Simple instance-based comparator for structured features. | Requires consistent scaling and distance choices; sensitive to irrelevant/missing features, class imbalance, and larger datasets. |

Compare these candidates only if the dataset contains suitable labels and supports a defensible experiment. Do not select an algorithm solely because it is listed here.

## Baseline and model evaluation

For Phase 2, a deterministic rule-based baseline may be implemented and visibly identified as such. Its rules, allowed inputs, limitations, and safety constraints must be documented; no learned parameters or fabricated training set should be implied.

For a labelled dataset, preserve a reproducible pipeline: versioned dataset/source notes, documented preprocessing, participant-level train/validation/test separation where possible, fixed random seeds, and model/configuration versions. Fit transformations only on training data. Prevent leakage across users or repeated measurements. Compare the candidate models against a simple documented baseline.

Report class distribution, confusion matrix, accuracy as a secondary summary, balanced accuracy, and per-class precision/recall/F1 with macro-F1 as a primary aggregate for imbalanced classes. Include uncertainty or repeated-split results where the dataset permits it. Evaluate recommendation safety, coverage, and usefulness separately from predictive metrics; a good classification score alone does not establish that an exercise plan is safe or effective. Explain limitations and population mismatch.

## Inference contract and safeguards

The future FastAPI request should use typed, validated fields for age, derived BMI, activity level, goal, and optional supported health indicators (each with units and provenance). The response should return:

- exercise category;
- bounded sessions per week and duration;
- controlled training-intensity category;
- workout-plan content at a safe level of specificity;
- explanation and method/model version;
- any missing-input limitation or safety notice.

Do not diagnose disease, recommend treatment, infer missing measurements, or use an unvalidated health indicator to increase training intensity. Unsafe or out-of-scope requests should result in a safe refusal or conservative message, not a success-shaped invented recommendation. A qualified review of safety rules and population boundaries remains necessary.

## Research decisions still open

- Which dataset, if any, has valid labels, licensing, population coverage, and enough relevant features?
- What target is being predicted, and how will a recommendation's quality be assessed beyond label matching?
- What input ranges and supported measurement units are justified?
- Which safety rules require expert review, and what should cause the system to abstain?
- Which model, if any, is supported by reproducible evaluation rather than assumption?
