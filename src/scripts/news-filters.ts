// Filters on the news page: All / Milestones / Partnerships / Perspectives.
// Without JavaScript the buttons stay hidden and every story shows.

export function initNewsFilters(): void {
  const group = document.querySelector<HTMLElement>('[data-news-filters]');
  if (!group) return;
  const buttons = [...group.querySelectorAll<HTMLButtonElement>('button[data-filter]')];
  const items = [...document.querySelectorAll<HTMLElement>('[data-news-item]')];
  const lead = document.querySelector<HTMLElement>('[data-news-lead]');
  const status = document.querySelector<HTMLElement>('[data-news-status]');

  const apply = (filter: string) => {
    let shown = 0;
    for (const item of items) {
      // With "All", the newest story is already shown large above, so the list skips it.
      const match = filter === 'all' ? !item.hasAttribute('data-is-lead') : item.dataset.type === filter;
      item.hidden = !match;
      if (match) shown++;
    }
    if (lead) lead.hidden = filter !== 'all';
    for (const button of buttons)
      button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    if (status) {
      const label = buttons.find((b) => b.dataset.filter === filter)?.firstChild?.textContent?.trim() ?? '';
      status.textContent =
        filter === 'all' ? 'Showing all stories.' : `Showing ${shown} ${label.toLowerCase()}.`;
    }
  };

  for (const button of buttons) button.addEventListener('click', () => apply(button.dataset.filter ?? 'all'));
  group.hidden = false;
  apply('all');
}
