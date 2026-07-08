const SKILLS = [
  'Python',
  'Pandas',
  'NumPy',
  'Scikit-learn',
  'Matplotlib',
  'Seaborn',
  'PostgreSQL',
  'MySQL',
];

function renderSkills() {
  const row = document.getElementById('skillsRow');
  if (!row) return;
  row.innerHTML = SKILLS.map(s => `<span class="skill-chip">${s}</span>`).join('');
}
