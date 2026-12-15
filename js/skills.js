const SKILLS = [
  'Python',
  'Pandas',
  'Scikit-Learn',
  'SQL',
  'MySQL',
  'PostgreSQL',
  'SQL Server',
  'Oracle SQL',
  'Machine Learning',
  'Power BI',
];

function renderSkills() {
  const row = document.getElementById('skillsRow');
  if (!row) return;
  row.innerHTML = SKILLS.map(s => `<span class="skill-chip">${s}</span>`).join('');
}
