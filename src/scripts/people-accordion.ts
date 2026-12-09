/** Let the open profile take over its visual row while keeping the native disclosure controls. */
export function initPeopleAccordion(): void {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const resizeGrid = new Map<Element, () => void>();
  const travel = { duration: 330, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' };

  document.querySelectorAll<HTMLElement>('[data-people-grid]').forEach((grid) => {
    const items = Array.from(grid.querySelectorAll<HTMLLIElement>(':scope > li'));
    let movement: Animation[] = [];
    let closing: Animation | undefined;

    const syncRow = () => {
      const active = items.findIndex((item) => item.querySelector('details[open]'));
      const columns = Number(getComputedStyle(grid).getPropertyValue('--people-columns'));
      const row = Math.floor(active / columns);

      items.forEach((item, index) => {
        const hidden = active !== -1 && index !== active && Math.floor(index / columns) === row;
        if (item.hidden !== hidden) item.hidden = hidden;
      });
    };

    const canAnimate = () => !reducedMotion.matches && typeof grid.animate === 'function';

    const move = (details: HTMLDetailsElement, open: boolean) => {
      const summary = details.querySelector('summary');
      const previousSummary = summary?.getBoundingClientRect();
      const previousTops = items.map((item) => (item.hidden ? undefined : item.getBoundingClientRect().top));

      movement.forEach((animation) => animation.cancel());
      movement = [];
      details.open = open;
      syncRow();

      // Move live elements from their old positions. They can keep drawing as they cross the viewport edge.
      const nextSummary = summary?.getBoundingClientRect();
      const nextTops = items.map((item) => (item.hidden ? undefined : item.getBoundingClientRect().top));
      const slide = previousSummary && nextSummary ? previousSummary.left - nextSummary.left : 0;
      if (
        summary &&
        previousSummary &&
        nextSummary &&
        slide &&
        Math.abs(previousSummary.width - nextSummary.width) < 2
      ) {
        movement.push(
          summary.animate([{ transform: `translateX(${slide}px)` }, { transform: 'none' }], travel),
        );
      }

      items.forEach((item, index) => {
        const before = previousTops[index];
        const after = nextTops[index];
        if (after === undefined) return;
        if (before === undefined) {
          movement.push(item.animate([{ opacity: 0 }, { opacity: 1 }], { ...travel, duration: 220 }));
        } else if (Math.abs(before - after) > 1) {
          movement.push(
            item.animate([{ transform: `translateY(${before - after}px)` }, { transform: 'none' }], travel),
          );
        }
      });
    };

    const change = (details: HTMLDetailsElement, open: boolean) => {
      closing?.cancel();
      closing = undefined;
      if (!canAnimate()) {
        details.open = open;
        syncRow();
        return;
      }

      const body = details.querySelector<HTMLElement>('.person-card__body');
      if (open || !body) {
        move(details, open);
        return;
      }

      const fade = body.animate([{ opacity: getComputedStyle(body).opacity }, { opacity: 0 }], {
        duration: 110,
        easing: 'ease-out',
        fill: 'forwards',
      });
      closing = fade;
      void fade.finished.then(
        () => {
          if (closing !== fade) return;
          closing = undefined;
          move(details, false);
          fade.cancel();
        },
        () => {},
      );
    };

    grid.addEventListener('toggle', syncRow, true);
    grid.addEventListener('click', (event) => {
      if (event.defaultPrevented || !canAnimate() || !(event.target instanceof Element)) return;
      const summary = event.target.closest('summary');
      const details = summary?.parentElement;
      if (!(details instanceof HTMLDetailsElement)) return;
      event.preventDefault();
      change(details, !details.open);
    });
    grid.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !(event.target instanceof Element)) return;
      const open = event.target.closest<HTMLDetailsElement>('details[open]');
      if (!open) return;
      event.preventDefault();
      change(open, false);
      open.querySelector('summary')?.focus({ preventScroll: true });
    });
    if ('ResizeObserver' in window) new ResizeObserver(syncRow).observe(grid);
    resizeGrid.set(grid, syncRow);
    syncRow();
  });

  const openLinkedProfile = () => {
    let id: string;
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch {
      return;
    }
    const profile = document.getElementById(id);
    const details = profile?.querySelector<HTMLDetailsElement>(':scope > details');
    const grid = profile?.closest('[data-people-grid]');
    if (!profile || !details || !grid) return;
    details.open = true;
    resizeGrid.get(grid)?.();
    requestAnimationFrame(() => {
      profile.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
  };

  openLinkedProfile();
  window.addEventListener('hashchange', openLinkedProfile);
}
