// Story page extras: reading-progress line, "Copy link", and the full-screen photo viewer.
// Each one quietly does nothing if its markup isn't on the page.

interface ViewerPhoto {
  src: string;
  alt: string;
  caption: string;
}

function initReadingProgress(): void {
  const bar = document.querySelector<HTMLElement>('[data-reading-progress]');
  const story = document.querySelector<HTMLElement>('[data-story]');
  if (!bar || !story) return;
  let frame = 0;
  const update = () => {
    frame = 0;
    const rect = story.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    const done = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1;
    bar.style.transform = `scaleX(${done})`;
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();
}

// There are two "Copy link" buttons (side panel on desktop, after the story on smaller screens);
// each reports in its own status text. "Link copied" comes from the button's data-copied-label
// (content/pages/news.yml).
function initCopyLink(): void {
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy-link]')) {
    const status = button.closest('[data-copy]')?.querySelector<HTMLElement>('[data-copy-status]');
    const copied = button.dataset.copiedLabel ?? '';
    button.addEventListener('click', async () => {
      const url = button.dataset.copyLink ?? window.location.href;
      try {
        await navigator.clipboard.writeText(url);
        if (status) status.textContent = copied;
      } catch {
        if (status) status.textContent = url;
      }
      window.setTimeout(() => {
        if (status && status.textContent === copied) status.textContent = '';
      }, 3000);
    });
  }
}

function initPhotoViewer(): void {
  const dialog = document.querySelector<HTMLDialogElement>('[data-viewer]');
  if (!dialog) return;
  const photos: ViewerPhoto[] = JSON.parse(dialog.dataset.photos ?? '[]');
  const image = dialog.querySelector<HTMLImageElement>('[data-viewer-image]');
  const count = dialog.querySelector<HTMLElement>('[data-viewer-count]');
  const prev = dialog.querySelector<HTMLButtonElement>('[data-viewer-prev]');
  const next = dialog.querySelector<HTMLButtonElement>('[data-viewer-next]');
  const close = dialog.querySelector<HTMLButtonElement>('[data-viewer-close]');
  if (!image || !photos.length) return;
  let index = 0;

  const show = (i: number) => {
    index = (i + photos.length) % photos.length;
    const photo = photos[index];
    image.src = photo.src;
    image.alt = photo.alt;
    if (count)
      count.textContent = `${index + 1} / ${photos.length}${photo.caption ? ` · ${photo.caption}` : ''}`;
    const single = photos.length < 2;
    if (prev) prev.hidden = single;
    if (next) next.hidden = single;
  };
  const open = (i: number) => {
    show(i);
    document.documentElement.classList.add('viewer-open');
    dialog.showModal();
  };

  document.querySelectorAll<HTMLButtonElement>('[data-viewer-open]').forEach((button) => {
    button.addEventListener('click', () => open(Number(button.dataset.viewerOpen ?? 0)));
  });
  prev?.addEventListener('click', () => show(index - 1));
  next?.addEventListener('click', () => show(index + 1));
  close?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => document.documentElement.classList.remove('viewer-open'));
  // Clicking the dark backdrop (outside the photo and its bar) closes the viewer.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
  // Swipe left or right on phones.
  let startX: number | null = null;
  dialog.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse') startX = event.clientX;
  });
  dialog.addEventListener('pointerup', (event) => {
    if (startX === null) return;
    const distance = event.clientX - startX;
    startX = null;
    if (Math.abs(distance) > 50) show(distance < 0 ? index + 1 : index - 1);
  });
}

// The photo strip at the end: arrows scroll by about one screen of photos. Arrows show only
// when the strip is wider than the page, and grey out at either end.
function initCarousel(): void {
  const carousel = document.querySelector<HTMLElement>('[data-carousel]');
  const track = carousel?.querySelector<HTMLElement>('[data-carousel-track]');
  const controls = carousel?.querySelector<HTMLElement>('[data-carousel-controls]');
  const prev = carousel?.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const next = carousel?.querySelector<HTMLButtonElement>('[data-carousel-next]');
  if (!track || !controls || !prev || !next) return;

  const update = () => {
    const overflow = track.scrollWidth - track.clientWidth > 4;
    controls.hidden = !overflow;
    prev.disabled = track.scrollLeft <= 4;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
  };
  const step = () => track.clientWidth * 0.9;
  prev.addEventListener('click', () => track.scrollBy({ left: -step() }));
  next.addEventListener('click', () => track.scrollBy({ left: step() }));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

export function initStoryPage(): void {
  initReadingProgress();
  initCopyLink();
  initPhotoViewer();
  initCarousel();
}
