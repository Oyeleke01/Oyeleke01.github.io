// All site content lives here. Edit this file; the components just render it.

export const profile = {
  name: 'Paul Oyeleke',
  role: 'Data Scientist & Machine Learning Engineer',
  intro:
    'Data scientist and ML engineer with 4+ years across HSBC, Barclays and OVO. I turn messy data into tested, explainable models, then ship them as APIs.',
  status: 'Open to Data Scientist and ML Engineer roles',

  email: 'paul.oyeleke@outlook.com',
  github: 'https://github.com/Oyeleke01',
  linkedin: 'https://www.linkedin.com/in/paul-oyeleke',
  // Drop your CV into /public and set this, e.g. '/Paul-Oyeleke-CV.pdf'. Leave '' to hide the button.
  cv: '',

  nav: [
    { id: 'work', label: 'Work' },
    { id: 'approach', label: 'Approach', secondary: true },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills', secondary: true },
    { id: 'contact', label: 'Contact' },
  ],
}

export const stats = [
  { value: '4+', label: 'Years in regulated banking and energy' },
  { value: '4', label: 'End-to-end ML and data projects' },
  { value: '2.26M+', label: 'Records in the largest model' },
  { value: 'AWS', label: 'Deployed with FastAPI' },
]

export const modelCard = [
  { label: 'Task', value: 'Data science and ML engineering' },
  { label: 'Trained on', value: 'Regulated delivery at HSBC, Barclays and OVO' },
  { label: 'Strengths', value: 'Leakage-free evaluation, reproducible pipelines, explainability, deployment' },
  { label: 'Evaluation', value: 'Held-out data, grouped splits, results reported honestly' },
]

export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'ml', label: 'Machine learning' },
  { id: 'dl', label: 'Deep learning' },
  { id: 'data', label: 'Data analysis' },
  { id: 'deployed', label: 'Deployed' },
]

// links.repo / links.demo: add the exact URLs. Until then the card links to your GitHub profile.
export const projects = [
  {
    id: 'readmission',
    title: 'Hospital Readmission Prediction',
    tagline: 'Risk scoring across 100,000+ patient records from 130 US hospitals.',
    categories: ['ml'],
    problem:
      'Flag patients at higher risk of readmission, with evaluation honest enough to trust.',
    approach: [
      'Tuned LightGBM and XGBoost, averaging results over 4 random seeds for stable estimates.',
      'Split by patient with an overlap assertion to stop leakage, and excluded hospice and deceased discharges.',
      'Tracked every run in MLflow, registered the champion model, and rebuilt the notebook as a config-driven, pytest-tested pipeline.',
      'Explained model drivers with SHAP and permutation importance.',
    ],
    outcome: 'Earlier optimistic figures were replaced with honest, leakage-free ones.',
    metrics: [
      { value: '≈0.58', label: 'Test recall' },
      { value: '≈0.66', label: 'Test ROC AUC' },
      { value: '100k+', label: 'Patient records' },
    ],
    stack: ['Python', 'LightGBM', 'XGBoost', 'scikit-learn', 'MLflow', 'SHAP', 'pytest'],
    links: { repo: '', demo: '' },
  },
  {
    id: 'defects',
    title: 'Industrial Defect Detection on AWS',
    tagline: 'Per-category defect classifiers served as an API on EC2.',
    categories: ['dl', 'deployed'],
    problem:
      'Classify manufacturing defects in bottles, screws and carpet from the MVTec AD dataset.',
    approach: [
      'EfficientNet-B2 transfer learning with partial unfreezing, class-weighted loss and dropout.',
      'Found test-folder defects leaking into training, rebuilt a stratified split with overlap assertions and discarded the inflated results.',
      'Served models with FastAPI on AWS EC2 behind locked-down security groups.',
      'Surfaced the weak screw model as a warning in the API instead of hiding it.',
    ],
    outcome: 'Clean held-out results, with the weakest category flagged as a known limitation.',
    metrics: [
      { value: '88.5%', label: 'Bottle recall' },
      { value: '97.3%', label: 'Carpet recall' },
      { value: '59.6%', label: 'Screw recall (flagged)' },
    ],
    stack: ['PyTorch', 'EfficientNet-B2', 'S3', 'SageMaker', 'FastAPI', 'EC2'],
    links: { repo: '', demo: '' },
  },
  {
    id: 'loans',
    title: 'Loan Interest Rate Prediction',
    tagline: 'A regression pipeline on 2.26M+ Lending Club records, with a live demo.',
    categories: ['ml', 'deployed'],
    problem: 'Predict loan interest rates at scale and make the model usable by non-engineers.',
    approach: [
      'Built a pipeline with imputation, scaling and a tuned XGBoost regressor.',
      'Analysed feature importance to see what drives the predicted rate.',
      'Exposed the model through a FastAPI inference service and a Gradio demo.',
    ],
    // NOTE: before publishing, double-check that loan grade or sub-grade is not a feature.
    // They largely determine the rate, so an R² this high could reflect near-leakage.
    outcome: '',
    metrics: [
      { value: '2.26M+', label: 'Records' },
      { value: '0.54', label: 'RMSE' },
      { value: '0.98', label: 'R²' },
    ],
    stack: ['Python', 'XGBoost', 'scikit-learn', 'FastAPI', 'Gradio'],
    links: { repo: '', demo: '' },
  },
  {
    id: 'nhs',
    title: 'NHS A&E Performance Analysis',
    tagline: 'Eight months of NHS England A&E data, cleaned and analysed in SQL.',
    categories: ['data'],
    problem: 'Understand how 4-hour A&E performance and long waits vary across England.',
    approach: [
      'Merged 8 monthly files into one MySQL table and validated it against source totals.',
      'Checked duplicates, nulls, types and impossible values before any analysis.',
      'Analysed performance with aggregations, CTEs and window functions, and documented limitations on GitHub.',
    ],
    outcome:
      'National Type 1 4-hour performance ranged 59.8% to 62.7%, while trusts ranged from 42.0% to 92.2%.',
    metrics: [
      { value: '1,596', label: 'Trust-month records' },
      { value: '+53%', label: '12-hour waits, Jul to Oct' },
      { value: '42–92%', label: 'Trust 4-hour range' },
    ],
    stack: ['MySQL', 'Python', 'pandas', 'SQL window functions'],
    links: { repo: '', demo: '' },
  },
]

export const principles = [
  {
    title: 'Evaluate honestly',
    body: 'Split by group, assert there is no overlap, and report held-out numbers. When a result looks too good, I go looking for the leak.',
  },
  {
    title: 'Build to repeat',
    body: 'Config-driven pipelines, tests and tracked experiments, so any result can be reproduced a month later.',
  },
  {
    title: 'Explain the model',
    body: 'SHAP and permutation importance turn a prediction into something a stakeholder can question and act on.',
  },
  {
    title: 'Ship it',
    body: 'FastAPI services, AWS deployment and small demos, so the model gets used and not only trained.',
  },
]

export const experienceIntro =
  'Four years of quality engineering in regulated banking and energy taught me to distrust a result until it has been verified. That is the habit I bring to machine learning.'

export const experience = [
  {
    role: 'Test Analyst',
    company: 'HSBC Bank',
    period: 'Apr 2023 – Present',
    points: [
      'Lead test planning and execution across multiple modules in Agile delivery within a regulated bank.',
      'Use SQL for data integration checks, plus risk analysis and defect triage, reporting risk to developers, analysts and stakeholders.',
    ],
  },
  {
    role: 'QA Analyst',
    company: 'OVO Energy',
    period: 'Jan 2022 – Mar 2023',
    points: [
      'Designed test plans, cases and scripts from business specifications.',
      'Ran cross-browser tests and tracked defects through to closure.',
    ],
  },
  {
    role: 'Junior Test Analyst',
    company: 'Barclays Bank',
    period: 'Jun 2020 – Dec 2021',
    points: [
      'Supported test planning, traceability matrices and end-to-end testing in JIRA, working with analysts and developers.',
    ],
  },
]

export const skills = [
  {
    group: 'Machine learning',
    items: ['scikit-learn', 'XGBoost', 'LightGBM', 'PyTorch', 'EfficientNet', 'Transfer learning', 'SHAP'],
  },
  {
    group: 'Data',
    items: ['Python', 'SQL (MySQL)', 'pandas', 'NumPy', 'Matplotlib', 'Jupyter', 'Data validation'],
  },
  {
    group: 'Deployment and tooling',
    items: ['FastAPI', 'AWS (S3, SageMaker, EC2, IAM)', 'MLflow', 'Gradio', 'Hugging Face Spaces', 'Git and GitHub', 'pytest'],
  },
  {
    group: 'Delivery',
    items: ['Agile', 'JIRA', 'Postman', 'Selenium', 'Exploratory testing', 'Documentation'],
  },
]

export const education = [
  'Bachelor of Business Administration (BBA)',
  'PyTorch for Deep Learning and Machine Learning, Zero to Mastery (2026)',
  'Complete A.I., Machine Learning and Data Science, Zero to Mastery (2026)',
  'AWS Cloud Practitioner (CLF-C02), in progress',
  'ISTQB Foundation Certificate, BCS',
]
