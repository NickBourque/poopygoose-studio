// Sign-ups go to a Kit form. The ID is the number in the form's embed code
// (app.kit.com/forms/<ID>/subscriptions). Leave it empty to fall back to a pre-filled email to the studio.
const KIT_FORM_ID = '10103804';
const STUDIO_EMAIL = 'hello@poopygoose.studio';

// The goose and his paper world live in paper-diorama.js (honks and plops happen in the scene).

/* ---------- sign-up ---------- */
const form = document.getElementById('signup');
const msg = document.getElementById('form-msg');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const email = form.email.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.textContent = 'That email looks a bit scrambled. Try again?';
    form.email.focus();
    return;
  }
  if (!KIT_FORM_ID) {
    const body = `Hi Poopy Goose Software,\n\nPlease add ${email} to the flock for dev updates.\n\nHonk!`;
    window.location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent('Add me to the flock')}&body=${encodeURIComponent(body)}`;
    msg.textContent = 'Your email app should open with a note to us. Hit send and you’re in!';
    return;
  }
  msg.textContent = 'Honking…';
  const button = form.querySelector('button');
  button.disabled = true;
  try {
    const body = new FormData();
    body.append('email_address', email);
    const res = await fetch(`https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`, {
      method: 'POST', headers: { Accept: 'application/json' }, body,
    });
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    if (data.status === 'success') {
      form.reset();
      msg.textContent = 'You’re in the flock! Check your inbox to confirm.';
    } else if (data.status === 'quarantined' && data.url) {
      // Kit wants a quick are-you-human check before it adds this address.
      const link = Object.assign(document.createElement('a'), { href: data.url, target: '_blank', rel: 'noopener', textContent: 'one quick check' });
      msg.replaceChildren('Almost there! Kit needs ', link, ' to make sure you’re not a robot goose.');
    } else {
      throw new Error(data.errors?.messages?.join(' ') || 'not subscribed');
    }
  } catch {
    msg.textContent = `Something went sideways. Email us at ${STUDIO_EMAIL} instead?`;
  } finally {
    button.disabled = false;
  }
});

/* ---------- the moves' clips ---------- */
// Each clip plays while it's on screen. With reduced motion they wait for their Play button.
// A clip that can't load (not made yet) stays hidden, and its card shows its icon.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const clips = [...document.querySelectorAll('.clip')];
const onScreen = new IntersectionObserver(entries => {
  for (const { target: card, isIntersecting } of entries) {
    const target = card.querySelector('.clip');
    const video = target.querySelector('video');
    if (!isIntersecting) { video.pause(); continue; }
    if (!target.classList.contains('ready')) {
      if (video.preload !== 'auto') { video.preload = 'auto'; video.load(); }
    }
    else if (!target.dataset.stopped && !calm.matches) video.play().catch(() => {});
  }
}, { rootMargin: '200px 0px' });
for (const clip of clips) {
  const video = clip.querySelector('video');
  const toggle = clip.querySelector('.clip-toggle');
  const label = () => { toggle.textContent = video.paused ? 'Play' : 'Pause'; };
  video.addEventListener('loadeddata', () => {
    clip.classList.add('ready');
    toggle.hidden = false;
    if (!calm.matches) video.play().catch(() => {});
    label();
  }, { once: true });
  video.addEventListener('play', label);
  video.addEventListener('pause', label);
  toggle.addEventListener('click', () => {
    if (video.paused) { delete clip.dataset.stopped; video.play().catch(() => {}); }
    else { clip.dataset.stopped = '1'; video.pause(); }
  });
  onScreen.observe(clip.parentElement); // the card: a hidden clip never counts as on screen
}

/* ---------- small things ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- copy buttons (the press kit's descriptions) ---------- */
// A button with data-copy="<id>" copies that element's text, paragraphs kept apart. Shown only where the
// clipboard can be written to.
for (const button of document.querySelectorAll('[data-copy]')) {
  const source = document.getElementById(button.dataset.copy);
  if (!source || !navigator.clipboard) continue;
  button.hidden = false;
  button.addEventListener('click', async () => {
    const text = [...source.querySelectorAll('p')].map(p => p.textContent.trim()).join('\n\n');
    try { await navigator.clipboard.writeText(text); button.textContent = 'Copied!'; }
    catch { button.textContent = 'Select it and copy'; }
    setTimeout(() => { button.textContent = 'Copy'; }, 2000);
  });
}
