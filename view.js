if (new URLSearchParams(location.search).get('view') === 'ai') {
  document.body.classList.add('view-ai');
  const summary = document.querySelector('.summary');
  if (summary) summary.textContent = 'I build tools around AI-assisted development: agent runtimes, persistent memory, and retrieval. My work spans financial systems and, more recently, SaaS and search, including relevance evaluation and local inference benchmarks.';
  const focus = document.querySelector('#massif-focus');
  if (focus) focus.textContent = 'Tooling & evaluation';
  const pdf = document.querySelector('.download');
  if (pdf) pdf.setAttribute('href', 'Sveinbjorn-Geirsson-CV-ai.pdf');

  for (const [container, selector, order] of [
    ['.massif-list', 'li', ['b-embed', 'b-search', 'b-ci', 'b-durable', 'b-cloud', 'b-monorepo']],
    ['#projects', 'article', ['p-spoon', 'p-oss', 'p-library', 'p-inference']],
    ['.skills', 'div', ['s-search', 's-cloud', 's-backend', 's-infra', 's-broader', 's-lang']]
  ]) {
    const parent = document.querySelector(container);
    if (!parent) continue;
    const items = [...parent.children].filter(item => item.matches(selector));
    const rank = item => {
      const index = order.findIndex(name => item.classList.contains(name));
      return index < 0 ? order.length : index;
    };
    items.sort((a, b) => rank(a) - rank(b));
    parent.append(...items);
  }
}
