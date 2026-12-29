// The four CT scans in the LungMate demo, and what the model really answered
export const SCANS = [
  { type: 'Adenocarcinoma', sure: '80%', box: [0.6452, 0.6019, 0.1281, 0.1406] },
  { type: 'Small cell carcinoma', sure: '53%', box: [0.3317, 0.6, 0.1028, 0.2217] },
  { type: 'Large cell carcinoma', sure: '85%', box: [0.5816, 0.4577, 0.1702, 0.2231] },
  { type: 'Squamous cell carcinoma', sure: '81%', box: [0.3094, 0.5519, 0.1248, 0.1825] },
];
