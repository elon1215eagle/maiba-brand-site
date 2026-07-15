document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) window.lucide.createIcons();
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));

  const dialog = document.querySelector('.video-dialog');
  const video = dialog.querySelector('video');
  const title = dialog.querySelector('.video-title');
  document.querySelectorAll('.video-open').forEach(button => {
    button.addEventListener('click', () => {
      video.src = button.dataset.video;
      title.textContent = button.dataset.title;
      dialog.showModal();
    });
  });
  const closeVideo = () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    dialog.close();
  };
  dialog.querySelector('.dialog-close').addEventListener('click', closeVideo);
  dialog.addEventListener('click', event => {
    if (event.target === dialog) closeVideo();
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });
  document.querySelectorAll('.reveal').forEach(item => observer.observe(item));
});
