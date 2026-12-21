export const experience = [
  {
    period: 'Sep 2026 – present',
    category: 'Research',
    role: 'Undergraduate Research Assistant, Robot Learning',
    organization: 'University of Illinois Urbana-Champaign',
    location: 'Urbana, IL',
    description: 'In Prof. Tong Zhang’s group, I study how to tell whether a room reconstructed from video works for robot manipulation.',
    highlights: [
      'Used Codex to reconstruct 1,000 indoor environments from RealEstate10K videos. Designed 64 robotics tasks, including six of the 20 the team selected for further development.',
      'Implemented the grasp, lift, and placement loop for a simulated Franka Panda. Used collision and reachability feedback to revise a failed motion.',
      'Built an evaluator that generates manipulation tests from video frames and object lists. Checked gripper contact at pickup and object stability after release to locate failures.',
    ],
  },
  {
    period: 'May – Aug 2026',
    category: 'Research',
    role: 'Undergraduate Research Assistant, AdvNet',
    organization: 'University of Illinois Urbana-Champaign',
    location: 'Urbana, IL · Remote',
    description: 'With Prof. Philip B. Godfrey, I built an AI-assisted search tool for AdvNet. A random forest regressor predicts how adversarial each network trace will be so we can test high-risk conditions first.',
    highlights: [
      'Trained the model on 1,000 traces using bandwidth, latency, duration, and queue length. On 1,000 held-out traces, it achieved R² = 0.922, MSE = 0.0017, and MAE = 0.0289.',
      'Ranked 10,000 traces by predicted score and tested the top 1,000 in AdvNet. The 95th percentile of measured scores reached 0.639, compared with 0.391–0.454 across five random-search baselines.',
      'Used Python (pandas, NumPy, scikit-learn), Bash, and Mahimahi to automate trace generation, model training, candidate ranking, evaluation, and benchmarking.',
    ],
  },
  {
    period: 'May – Aug 2026',
    category: 'Industry',
    role: 'AI Product Analyst Intern',
    organization: 'BOSMA',
    location: 'California, USA',
    description: 'I built an AI agent that calls a LightGBM model to estimate the failure risk of each smart home security device or camera. The model achieved a ROC-AUC of 0.79 on held-out data.',
    highlights: [
      'Combined usage and performance telemetry from approximately 13,400 devices with features derived from product test scores, failure logs, and device attributes. Evaluated precision, recall, and F1.',
      'Used SHAP to identify which features contributed most to elevated risk scores and recommended changes to improve hardware design and product reliability.',
    ],
  },
  {
    period: 'Jun – Jul 2025',
    category: 'Industry',
    role: 'Quantitative Risk Control Intern',
    organization: 'Beijing Zhongguancun Bank',
    location: 'Beijing, China',
    description: 'I compared XGBoost, LightGBM, and decision tree models for predicting loan defaults using 145,000 anonymized borrower records.',
    highlights: [
      'Joined borrower, loan, and repayment records in SQL, imputed missing values, flagged outliers, engineered features, and tuned hyperparameters with grid search.',
      'Achieved a ROC-AUC of 0.77 and a Kolmogorov–Smirnov (KS) statistic of 0.28 on held-out data. Presented feature importance and model trade-offs to the risk management team.',
    ],
  },
]
