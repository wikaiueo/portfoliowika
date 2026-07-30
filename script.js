function filterPortfolio(category) {
  // Hide all categories
  const categories = document.querySelectorAll('.portfolio-category');
  categories.forEach(cat => cat.classList.add('hidden'));

  // Show selected category
  const targetCategory = document.getElementById(`content-${category}`);
  if (targetCategory) {
    targetCategory.classList.remove('hidden');
  }

  // Update button styles
  const buttons = document.querySelectorAll('.tab-btn');
  buttons.forEach(btn => {
    btn.classList.remove('bg-indigo-600', 'text-white');
    btn.classList.add('bg-slate-800', 'text-slate-300');
  });

  const activeBtn = document.getElementById(`btn-${category}`);
  if (activeBtn) {
    activeBtn.classList.remove('bg-slate-800', 'text-slate-300');
    activeBtn.classList.add('bg-indigo-600', 'text-white');
  }
}
