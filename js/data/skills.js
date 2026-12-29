// Skills: each one, and where Harshit really used it
export const PLACES = [
  'Karolinska Institutet',
  'Massive Dynamic Sweden',
  'KTH Rocketry',
  'DRDO',
  'Tata Memorial Hospital',
  'ISRO',
  'PatchPilot',
  'Ask the Bank',
  'Car paths',
  'Dance or tempo',
  'LungMate',
  'Safety devices',
];

export const SKILLS = [
  {
    group: 'Agents and LLMs',
    says: 'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.',
    skills: [
      { name: 'LangGraph', places: ['Massive Dynamic Sweden', 'PatchPilot'] },
      { name: 'Tool calling', places: ['Massive Dynamic Sweden'] },
      { name: 'Human approval', places: ['Massive Dynamic Sweden', 'PatchPilot'] },
      { name: 'RAG', places: ['Ask the Bank', 'PatchPilot'] },
      { name: 'Vector search', places: ['PatchPilot', 'Ask the Bank'] },
      { name: 'Text-to-SQL', places: ['Ask the Bank'] },
      { name: 'Guardrails', places: ['Ask the Bank'] },
      { name: 'Evaluation', places: ['Ask the Bank', 'Car paths', 'Dance or tempo', 'Karolinska Institutet'] },
    ],
  },
  {
    group: 'Machine learning',
    says: 'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.',
    skills: [
      { name: 'PyTorch', places: ['Karolinska Institutet', 'Car paths', 'LungMate'] },
      { name: 'Flow matching', places: ['Karolinska Institutet', 'Car paths'] },
      { name: 'State-space models', places: ['Karolinska Institutet'] },
      { name: 'Diffusion', places: ['Karolinska Institutet'] },
      { name: 'Transformers', places: ['LungMate'] },
      { name: 'Computer vision', places: ['LungMate', 'Tata Memorial Hospital', 'Safety devices'] },
      { name: 'Grad-CAM and SHAP', places: ['Tata Memorial Hospital'] },
      { name: 'scikit-learn', places: ['Dance or tempo'] },
    ],
  },
  {
    group: 'Engineering',
    says: 'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.',
    skills: [
      {
        name: 'Python',
        places: [
          'Karolinska Institutet',
          'Massive Dynamic Sweden',
          'Tata Memorial Hospital',
          'PatchPilot',
          'Ask the Bank',
          'Car paths',
          'Dance or tempo',
          'LungMate',
        ],
      },
      { name: 'SQL', places: ['Ask the Bank'] },
      { name: 'FastAPI', places: ['Massive Dynamic Sweden', 'Ask the Bank'] },
      { name: 'PostgreSQL', places: ['Massive Dynamic Sweden', 'PatchPilot'] },
      { name: 'Docker', places: ['Ask the Bank'] },
      { name: 'MLflow', places: ['PatchPilot'] },
      { name: 'MATLAB', places: ['DRDO'] },
      { name: 'Embedded systems', places: ['KTH Rocketry', 'Safety devices'] },
      { name: 'Signal processing', places: ['ISRO', 'DRDO'] },
    ],
  },
];
