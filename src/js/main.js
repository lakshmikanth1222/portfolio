/* ═══════════════════════════════════════════════════════════════════════
   MAIN ORCHESTRATOR — 6-Chapter Morphing 3D Engine + Certifications +
   Direct Project Demo Links + Mobile Drawer + Animated Social Cards
   ═══════════════════════════════════════════════════════════════════════ */

import Lenis from 'lenis';
import {
  PROFILE,
  PROJECTS,
  EXPERIENCE,
  EDUCATION,
  CERTIFICATIONS,
  SKILLS
} from './data.js';
import { MorphingPortfolioScene, CHAPTER_META } from './scene.js';

let sceneCtrl = {
  setScrollProgress: () => {},
  setHoveredProject: () => {},
  setHoveredExperience: () => {},
  setCertAccent: () => {},
  setSkillBoost: () => {}
};

/* ─── Render Work (with direct Live Demo & GitHub buttons!) ─── */
function renderWork() {
  const el = document.getElementById('workList');
  if (!el) return;
  el.innerHTML = PROJECTS.map((p, idx) => `
    <article class="work-row reveal" data-id="${p.id}" data-idx="${idx}">
      <div class="work-num mono">${p.num}</div>
      <div>
        <div class="work-meta mono">
          <span class="work-tag">${p.tag}</span>
          <span class="work-year">${p.year}</span>
        </div>
        <h3 class="work-title">${p.title}</h3>
      </div>
      <div class="work-arrow" aria-hidden="true">↗</div>
      <div class="work-right">
        <p class="work-summary">${p.summary}</p>
        <div class="work-bottom">
          <div class="work-stack">
            ${p.stack.map((s) => `<span class="chip">${s}</span>`).join('')}
          </div>
          <div class="work-actions">
            ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer" class="work-action-btn is-demo" data-stop-modal>Live Demo ↗</a>` : ''}
            ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener noreferrer" class="work-action-btn" data-stop-modal>GitHub ↗</a>` : ''}
          </div>
        </div>
      </div>
    </article>
  `).join('');

  el.querySelectorAll('.work-row').forEach((row) => {
    const idx = Number(row.dataset.idx);
    row.addEventListener('click', (e) => {
      if (e.target.closest('[data-stop-modal]')) return;
      const proj = PROJECTS.find((p) => p.id === row.dataset.id);
      if (proj) openModal(proj);
    });
    row.addEventListener('mouseenter', () => sceneCtrl.setHoveredProject(idx));
    row.addEventListener('mouseleave', () => sceneCtrl.setHoveredProject(-1));
  });
}

/* ─── Render Experience (Interactive rows + 3D Double-Helix milestone link + modal) ─── */
function renderExperience() {
  const expEl = document.getElementById('expList');
  if (expEl) {
    expEl.innerHTML = EXPERIENCE.map((e, idx) => `
      <article class="exp-row reveal" data-exp-id="${e.id}" data-idx="${idx}">
        <div class="work-num mono">${e.num}</div>
        <div>
          <div class="exp-meta mono">
            <span class="work-tag">${e.tag}</span>
            <span class="exp-period">${e.period}</span>
          </div>
          <h3 class="exp-role">${e.role}</h3>
          <div class="exp-org">${e.org}</div>
        </div>
        <div class="work-arrow" aria-hidden="true">↗</div>
        <div class="exp-right">
          <ul class="exp-points">
            ${e.points.map((pt) => `<li>${pt}</li>`).join('')}
          </ul>
          <div class="work-bottom">
            <div class="work-stack">
              ${e.stack.slice(0, 5).map((s) => `<span class="chip">${s}</span>`).join('')}
            </div>
            ${e.live ? `<div class="work-actions"><a href="${e.live}" target="_blank" rel="noopener noreferrer" class="work-action-btn is-demo" data-stop-modal>${e.liveLabel}</a></div>` : ''}
          </div>
        </div>
      </article>
    `).join('');

    expEl.querySelectorAll('.exp-row').forEach((row) => {
      const idx = Number(row.dataset.idx);
      row.addEventListener('click', (e) => {
        if (e.target.closest('[data-stop-modal]')) return;
        const item = EXPERIENCE.find((x) => x.id === row.dataset.expId);
        if (item) openExpModal(item);
      });
      row.addEventListener('mouseenter', () => sceneCtrl.setHoveredExperience(idx));
      row.addEventListener('mouseleave', () => sceneCtrl.setHoveredExperience(-1));
    });
  }

  const eduEl = document.getElementById('eduBlock');
  if (eduEl) {
    eduEl.innerHTML = `
      <div class="edu-top">
        <span class="exp-period mono">${EDUCATION.period}</span>
        <div class="edu-cgpa">
          <strong>${EDUCATION.cgpa}</strong>
          <span class="mono">CGPA</span>
        </div>
      </div>
      <div class="edu-lines">
        <h3 class="edu-degree">${EDUCATION.degree}</h3>
        <div class="edu-branch">${EDUCATION.branch}</div>
        <div class="edu-org">${EDUCATION.school} · ${EDUCATION.location}</div>
      </div>
    `;
    eduEl.classList.add('reveal');
  }
}

/* ─── Render Transparent Certifications Rows (matches Experience, links to 3D Crystal) ─── */
function renderCertifications() {
  const el = document.getElementById('certsGrid');
  if (!el) return;
  el.innerHTML = CERTIFICATIONS.map((c) => `
    <article class="cert-card reveal" style="--cert-accent:${c.accent}; --cert-glow:${c.accent}1f;" data-accent="${c.accent}">
      <div class="cert-meta-col">
        <div class="cert-badge-line">
          <span class="cert-badge">${c.badge}</span>
          <span class="cert-issuer mono">${c.issuer}</span>
        </div>
        <span class="cert-verified mono">Verified · ${c.code}</span>
      </div>
      <div class="cert-main-col">
        <h3 class="cert-title">${c.title}</h3>
        <p class="cert-desc">${c.description}</p>
      </div>
      <div class="cert-action-col">
        <span class="cert-kind mono">${c.kind}</span>
        ${c.url
          ? `<a href="${c.url}" target="_blank" rel="noopener noreferrer" class="cert-link">${c.urlLabel} ↗</a>`
          : `<span class="cert-kind mono">Completed</span>`}
      </div>
    </article>
  `).join('');

  el.querySelectorAll('.cert-card').forEach((card) => {
    card.addEventListener('mouseenter', () => sceneCtrl.setCertAccent(card.dataset.accent));
    card.addEventListener('mouseleave', () => sceneCtrl.setCertAccent(null));
  });
}

/* ─── Render Technical Stack ─── */
function renderSkills() {
  const el = document.getElementById('skillsTable');
  if (!el) return;
  el.innerHTML = SKILLS.map((g, i) => `
    <div class="skill-row reveal" data-boost="${(1.45 + i * 0.16).toFixed(2)}">
      <div class="skill-group">${g.group}</div>
      <div class="skill-items">
        ${g.items.map((item) => `<span class="skill-item">${item}</span>`).join('')}
      </div>
    </div>
  `).join('');

  el.querySelectorAll('.skill-row').forEach((row) => {
    row.addEventListener('mouseenter', () => sceneCtrl.setSkillBoost(Number(row.dataset.boost)));
    row.addEventListener('mouseleave', () => sceneCtrl.setSkillBoost(1.0));
  });
}

/* ─── 6-Chapter Rail Indicator ─── */
const sceneDotsEl = document.getElementById('sceneDots');
const sceneNumEl = document.getElementById('sceneNum');
const sceneNameEl = document.getElementById('sceneName');
const navLinks = document.querySelectorAll('.nav-link');

function updateChapterUI(idx) {
  const meta = CHAPTER_META[idx] || CHAPTER_META[0];
  if (sceneNumEl) sceneNumEl.textContent = meta.num;
  if (sceneNameEl) sceneNameEl.textContent = meta.label;
  sceneDotsEl?.querySelectorAll('.scene-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
  navLinks.forEach((link) => link.classList.toggle('active', link.dataset.section === meta.id));
}

if (sceneDotsEl) {
  sceneDotsEl.innerHTML = CHAPTER_META.map(
    (m, i) => `<button type="button" class="scene-dot${i === 0 ? ' active' : ''}" data-target="#${m.id}" aria-label="Jump to ${m.label}" title="${m.num} ${m.label}"></button>`
  ).join('');
}

/* ─── Mobile Drawer Menu ─── */
const menuBtn = document.getElementById('menuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');

function setDrawer(open) {
  menuBtn?.classList.toggle('open', open);
  menuBtn?.setAttribute('aria-expanded', String(open));
  mobileDrawer?.classList.toggle('open', open);
  mobileDrawer?.setAttribute('aria-hidden', String(!open));
  if (open) lenis.stop();
  else lenis.start();
}

menuBtn?.addEventListener('click', () => {
  const isOpen = mobileDrawer?.classList.contains('open');
  setDrawer(!isOpen);
});

/* ─── Project Detail Modal ─── */
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');

function openModal(p) {
  if (!modal || !modalBody) return;
  modalBody.innerHTML = `
    <div class="mono" style="color:var(--accent)">${p.num} · ${p.tag} · ${p.year}</div>
    <h2 class="modal-title">${p.title}</h2>
    <div class="mono" style="color:var(--muted);margin-bottom:1.1rem;">${p.context}</div>
    <p style="color:rgba(245,245,247,0.82);line-height:1.65;">${p.summary}</p>
    <ul class="modal-list">
      ${p.highlights.map((h) => `<li>${h}</li>`).join('')}
    </ul>
    <div class="work-stack">
      ${p.stack.map((s) => `<span class="chip">${s}</span>`).join('')}
    </div>
    <div class="modal-actions">
      ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Open Live Demo ↗</a>` : ''}
      ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">GitHub Repository ↗</a>` : ''}
    </div>
  `;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function openExpModal(e) {
  if (!modal || !modalBody) return;
  modalBody.innerHTML = `
    <div class="mono" style="color:var(--accent)">${e.num} · ${e.tag} · ${e.period}</div>
    <h2 class="modal-title">${e.role}</h2>
    <div class="mono" style="color:var(--muted);margin-bottom:1.1rem;">${e.org} · ${e.location}</div>
    <ul class="modal-list">
      ${e.details.map((d) => `<li>${d}</li>`).join('')}
    </ul>
    <div class="work-stack">
      ${e.stack.map((s) => `<span class="chip">${s}</span>`).join('')}
    </div>
    ${e.live ? `<div class="modal-actions"><a href="${e.live}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${e.liveLabel}</a></div>` : ''}
  `;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal?.classList.remove('open');
  modal?.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModal));
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    if (mobileDrawer?.classList.contains('open')) setDrawer(false);
  }
});

/* ─── Mount Sections ─── */
renderWork();
renderExperience();
renderCertifications();
renderSkills();

/* ─── Mount WebGL 6-Chapter Morphing Scene ─── */
try {
  const canvas = document.getElementById('webgl');
  if (canvas) sceneCtrl = new MorphingPortfolioScene(canvas, updateChapterUI);
} catch (err) {
  console.warn('WebGL unavailable, rendering clean editorial layout:', err);
}

/* ─── Smooth Scrolling (Lenis) ─── */
const lenis = new Lenis({
  duration: 1.08,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

const header = document.getElementById('header');
lenis.on('scroll', ({ scroll, limit }) => {
  header?.classList.toggle('scrolled', scroll > 48);
  const progress = limit > 0 ? scroll / limit : 0;
  sceneCtrl.setScrollProgress(progress);
});

document.querySelectorAll('a[href^="#"], .scene-dot').forEach((el) => {
  el.addEventListener('click', (e) => {
    const id = el.getAttribute('href') || el.dataset.target;
    if (id && id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        if (mobileDrawer?.classList.contains('open')) setDrawer(false);
        lenis.scrollTo(target, { offset: -16 });
      }
    }
  });
});

/* ─── Scroll Reveal ─── */
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        revealObs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

/* ─── Copy Email ─── */
const copyBtn = document.getElementById('copyEmail');
const copyLabel = document.getElementById('copyEmailLabel');
copyBtn?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(PROFILE.email);
    if (copyLabel) copyLabel.textContent = 'Copied — ' + PROFILE.email;
    setTimeout(() => { if (copyLabel) copyLabel.textContent = PROFILE.email; }, 2200);
  } catch {
    window.location.href = `mailto:${PROFILE.email}`;
  }
});

/* ─── Contact Form (Formspree) ─── */
const form = document.getElementById('contactForm');
const formError = document.getElementById('formError');
const formSuccess = document.getElementById('formSuccess');
const submitBtn = document.getElementById('submitBtn');
const resetFormBtn = document.getElementById('resetFormBtn');

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (formError) formError.textContent = '';

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const purpose = form.purpose.value;
  const message = form.message.value.trim();

  if (!name || !email || !purpose || !message) {
    if (formError) formError.textContent = 'Please complete all required fields.';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    if (formError) formError.textContent = 'Please enter a valid email address.';
    return;
  }

  const orig = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (res.ok) {
      form.reset();
      form.style.display = 'none';
      if (formSuccess) formSuccess.hidden = false;
    } else if (formError) {
      formError.textContent = 'Submission failed. Please try again.';
    }
  } catch {
    if (formError) formError.textContent = 'Network error. Please check your connection.';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = orig;
  }
});

resetFormBtn?.addEventListener('click', () => {
  if (formSuccess) formSuccess.hidden = true;
  if (form) form.style.display = '';
});
