// V8.3: user-initiated YouTube playback. No iframe until a visitor opens the interview.
(() => {
  const dialog = document.getElementById('interview-video-dialog');
  const title = document.getElementById('interview-video-title');
  const player = document.getElementById('interview-video-player');
  const external = document.getElementById('interview-youtube-link');
  const close = dialog.querySelector('.interview-close');
  const entries = [...document.querySelectorAll('[data-interview-video]')];
  let previous = null;
  for (const entry of entries) {
    const thumb = entry.querySelector('img');
    const hideBroken = () => { thumb.hidden = true; };
    thumb.addEventListener('error', hideBroken);
    if (thumb.complete && !thumb.naturalWidth) hideBroken();
    entry.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !dialog.showModal) return;
      e.preventDefault();
      if (dialog.open) return;
      previous = entry;
      title.textContent = entry.dataset.interviewTitle;
      external.href = entry.href;
      const iframe = document.createElement('iframe');
      iframe.title = entry.dataset.interviewTitle;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(entry.dataset.interviewVideo) + '?autoplay=1&playsinline=1&rel=0';
      player.replaceChildren(iframe);
      dialog.showModal();
      document.documentElement.classList.add('interview-video-open');
      close.focus({preventScroll:true});
    });
  }
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    player.replaceChildren(); // stop playback and release the player
    document.documentElement.classList.remove('interview-video-open');
    if (previous?.isConnected) previous.focus({preventScroll:true});
    previous = null;
  });
  const runway = document.querySelector('#collector .orbit-runway');
  const stage = document.querySelector('#collector .orbit-stage');
  const orbitEntry = document.querySelector('#collector .orbit-heading .interview-video-entry');
  if (runway && stage && orbitEntry) {
    let queued = false;
    const update = () => {
      queued = false;
      const nav = document.querySelector('.story-nav')?.getBoundingClientRect().height || 48;
      const p = (nav - runway.getBoundingClientRect().top) / Math.max(1,runway.offsetHeight-stage.offsetHeight);
      const frozen = document.documentElement.classList.contains('motion-paused');
      // Fade with the heading, then remove from focus order before the chapter transition.
      const transitioning = frozen ? p >= .90 : p >= .835;
      orbitEntry.inert = transitioning;
      orbitEntry.style.visibility = transitioning ? 'hidden' : 'visible';
    };
    const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    addEventListener('scroll', schedule, {passive:true});
    addEventListener('resize', schedule);
    new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
    schedule();
  }
})();
