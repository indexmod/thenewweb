(() => {
  const gallery = document.querySelector('main');
  const previews = [...gallery.querySelectorAll('.preview')];
  const frames = new Map(previews.map(preview => [preview.querySelector('iframe[data-src]'), preview]));
  frames.delete(null);

  function available(frame) {
    return frames.get(frame).open && !frame.closest('[hidden]');
  }

  function load(frame) {
    if (!frame.hasAttribute('src')) frame.setAttribute('src', frame.dataset.src);
  }

  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting && available(target)) load(target);
    }
  }, { rootMargin: '150px 0px' }) : null;

  function sync(frame) {
    if (!available(frame)) {
      observer?.unobserve(frame);
      frame.removeAttribute('src');
    } else if (observer) {
      observer.observe(frame);
    } else {
      frame.loading = 'lazy';
      load(frame);
    }
  }

  for (const [frame, preview] of frames) {
    preview.addEventListener('toggle', () => sync(frame));
    sync(frame);
  }
  gallery.addEventListener('collectionchange', () => {
    for (const frame of frames.keys()) sync(frame);
  });
})();
