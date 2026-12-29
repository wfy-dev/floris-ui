import { PALETTES } from './data/palettes.js';

const I18N = {
  en: {
    navMotion: 'Motion Lab',
    navPlayground: 'Web & Mobile',
    navPrompts: 'AI Prompts',
    navExport: 'Tokens',
    heroBadge: 'Open-Source Web & Mobile Color System · 23 Themes × Liquid Glass & Motion',
    heroLine1: 'Color & motion crafted for',
    heroSub: '23 curated palettes engineered into WCAG-verified Light & Dark tokens, iOS Liquid Glass refraction, 60fps motion primitives, and copy-ready AI Prompts.',
    ctaExplore: 'Preview Mobile & Web',
    ctaPrompts: 'Copy AI Prompt ✦',
    activeThemeLabel: 'Active Theme · Click for Ripple Transition',
    motionTitle: 'Tactile 60fps motion powered by theme tokens',
    motionDesc: 'Drag the 3D card deck, tilt the specular card, glide across the physics dock, or trigger particle bursts.',
    stackTitle: 'Drag or flick cards to cycle',
    dockTitle: 'Glide & click to ripple-switch',
    dockHint: 'Hover icons for cosine spring scaling · Click any tile for circular ripple theme switch.',
    playgroundTitle: 'Redesigned Mobile App & Web Interfaces',
    playgroundDesc: 'Tap the mobile bottom bar to switch between 4 live screens, or trigger a Dynamic Island notification.',
    tabMobile: 'Mobile App',
    tabSaas: 'Web SaaS',
    tabEditorial: 'Web Editorial',
    tabComponents: 'Component Lab',
    mobilePanelTitle: 'Built for iOS, Android & Mini-Programs',
    mobilePanelDesc: 'Test real mobile ergonomics right inside the phone frame: switch between 4 live app screens, toggle OLED Dark Mode, or fire a Dynamic Island notification pill.',
    promptTitle: 'Drop Floris UI into any AI coding tool',
    promptDesc: 'Auto-hydrated with the currently active palette’s exact hex tokens, WCAG rules, and motion guidelines — paste directly into Cursor, Antigravity, v0, Bolt, or Claude.',
    promptTabWeb: 'Web UI Prompt',
    promptTabMobile: 'Mobile App Prompt',
    promptTabRules: 'Cursor / AGENTS.md Rule',
    copyPromptBtn: 'Copy AI Prompt ✦',
    holoTitle: 'Layered Depth & Specular Glare',
    holoDesc: 'Move your pointer across this surface to experience floating Z-axis typography and theme-tinted holographic sheen.',
    shaderCaptionDefault: 'Live theme fluid background generator · Glide to warp, export PNG top-right',
    exportTitle: 'Copy production tokens in one click',
    exportDesc: 'Export the currently active theme as CSS Variables, Tailwind CSS v4, shadcn/ui HSL variables, or W3C JSON.',
    morphWords: ['Web Interfaces.', 'Mobile Apps.', 'SaaS Dashboards.', 'AI-Built UIs.'],
  },
  zh: {
    navMotion: '炫酷动效',
    navPlayground: '移动与网页端',
    navPrompts: 'AI 提示词',
    navExport: '代码导出',
    heroBadge: '开源网页与移动端色彩系统 · 23 套主题 × 液态玻璃与 60fps 动效',
    heroLine1: '将高级配色与液态玻璃注入',
    heroSub: '23 套通过 WCAG 对比度校验的明暗双模式色彩体系，融合开源 SVG 液态玻璃折射、磨砂毛玻璃、可拖拽 3D 卡片与可直接喂给 Cursor / Antigravity / v0 的工程级 AI 提示词。',
    ctaExplore: '体验移动端与网页',
    ctaPrompts: '复制 AI 提示词 ✦',
    activeThemeLabel: '当前主题 · 点击触发全屏圆形水波纹换肤',
    motionTitle: '随主题实时联动的 60fps 炫酷交互动效',
    motionDesc: '拖拽甩飞 3D 堆叠卡片、倾斜镜面高光卡片、滑过物理放大 Dock 栏，或点击触发主题粒子爆裂。',
    stackTitle: '按住拖拽或甩飞 3D 堆叠卡片',
    dockTitle: '滑过物理放大 · 点击波纹换肤',
    dockHint: '鼠标滑过体验余弦弹簧放大 · 点击色块触发全屏圆形扩散换肤。',
    playgroundTitle: '重构升级：移动端 App 样机与网页界面',
    playgroundDesc: '直接点击手机底部玻璃导航栏切换 4 个真实 App 页面，或触发顶部灵动岛实时弹窗动画。',
    tabMobile: '移动端 App',
    tabSaas: 'Web 看板',
    tabEditorial: '网页排版',
    tabComponents: '组件实验室',
    mobilePanelTitle: '专为 iOS、Android 与小程序打磨',
    mobilePanelDesc: '直接在样机中体验真实移动端交互：切换首页 / 数据环图 / 沉浸音频 / 外观设置 4 个界面，一键开关 OLED 暗黑模式或触发灵动岛动态通知。',
    promptTitle: '一键复制 AI 提示词，直接生成同款高颜值界面',
    promptDesc: '自动填入当前选中主题的精确色值、明暗规则与动效规范 —— 复制到 Cursor、Antigravity、v0、Bolt 或 Claude 即可直接开写。',
    promptTabWeb: 'Web 网页提示词',
    promptTabMobile: '移动端 App 提示词',
    promptTabRules: 'Cursor / AGENTS.md 规则',
    copyPromptBtn: '一键复制提示词 ✦',
    holoTitle: '3D 立体分层与镜面高光追踪',
    holoDesc: '鼠标在卡片上滑动，感受真实 Z 轴悬浮景深、多层阴影与随主题色联动的全息镜面反光。',
    shaderCaptionDefault: '同色系动态背景生成器 · 滑动鼠标搅动流体，右上角导出 PNG',
    exportTitle: '一键复制生产级设计令牌',
    exportDesc: '按当前选中主题即时导出 CSS Variables、Tailwind CSS v4、shadcn/ui 变量或标准 JSON。',
    morphWords: ['现代网页界面', '移动端 App', 'SaaS 数据看板', 'AI 生成的 UI'],
  },
};

const state = {
  themeId: PALETTES[0].id,
  mode: 'light',
  lang: 'zh',
  codeFormat: 'css',
  promptType: 'web',
  morphIndex: 0,
  stackOrder: PALETTES.slice(0, 4).map((p) => p.id),
  mobileScreen: 'home',
  mobileFilter: 'all',
  mobileRange: '7d',
  trackIndex: 0,
  isPlaying: true,
  isLiked: false,
};

const root = document.documentElement;
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function getCurrentPalette() {
  return PALETTES.find((p) => p.id === state.themeId) || PALETTES[0];
}

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function rgbToHsl({ r, g, b }) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h /= 6;
  }
  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

function isDarkHex(hex) {
  const { r, g, b } = hexToRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.56;
}

let toastTimer;
function showToast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`✓ Copied ${label}`);
  } catch {
    showToast(`Ready: ${label}`);
  }
}

// --- 1. Circular Ripple View Transition Theme Switch -------------------------

function runWithCircularRipple(event, updateFn) {
  const x = event?.clientX ?? window.innerWidth / 2;
  const y = event?.clientY ?? 80;
  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );
  root.style.setProperty('--ripple-x', `${x}px`);
  root.style.setProperty('--ripple-y', `${y}px`);
  root.style.setProperty('--ripple-r', `${Math.ceil(maxRadius)}px`);

  if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.startViewTransition(() => updateFn());
  } else {
    updateFn();
  }
}

// --- 2. 60fps Fluid Aurora + Magnetic Constellation Particles ----------------

const fluidState = {
  mouseX: 0.5,
  mouseY: 0.35,
  px: -999,
  py: -999,
  colors: [
    { r: 233, g: 156, b: 176 },
    { r: 241, g: 210, b: 218 },
    { r: 74, g: 57, b: 46 },
  ],
  targetColors: [
    { r: 233, g: 156, b: 176 },
    { r: 241, g: 210, b: 218 },
    { r: 74, g: 57, b: 46 },
  ],
};

function syncFluidColors() {
  const p = getCurrentPalette();
  const m = p.modes[state.mode];
  fluidState.targetColors = [
    hexToRgb(m.accentSoft),
    hexToRgb(m.secondary),
    hexToRgb(m.accent),
  ];
}

function initFluidCanvas() {
  const canvas = $('#fluidCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;

  const particles = Array.from({ length: 38 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r: 1.6 + Math.random() * 2.4,
    ci: Math.floor(Math.random() * 3),
  }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  window.addEventListener('pointermove', (e) => {
    fluidState.px = e.clientX;
    fluidState.py = e.clientY;
    fluidState.mouseX = e.clientX / Math.max(width, 1);
    fluidState.mouseY = e.clientY / Math.max(height, 1);
  });

  function draw(now) {
    const t = now * 0.00055;
    for (let i = 0; i < 3; i++) {
      const c = fluidState.colors[i];
      const tc = fluidState.targetColors[i];
      c.r += (tc.r - c.r) * 0.06;
      c.g += (tc.g - c.g) * 0.06;
      c.b += (tc.b - c.b) * 0.06;
    }

    ctx.clearRect(0, 0, width, height);
    const alphaBase = state.mode === 'dark' ? 0.17 : 0.24;

    // 1) Fluid aurora clouds
    for (let layer = 0; layer < 3; layer++) {
      const c = fluidState.colors[layer];
      const cx = width * (0.2 + layer * 0.32 + Math.sin(t * (0.8 + layer * 0.3) + layer * 2) * 0.14 + (fluidState.mouseX - 0.5) * 0.1);
      const cy = height * (0.18 + layer * 0.26 + Math.cos(t * (0.7 + layer * 0.25) + layer) * 0.12 + (fluidState.mouseY - 0.5) * 0.09);
      const radius = Math.max(width, height) * (0.34 + layer * 0.06);
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, `rgba(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)}, ${alphaBase})`);
      grad.addColorStop(0.55, `rgba(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)}, ${alphaBase * 0.3})`);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }

    // 2) Interactive magnetic constellation particles
    const lineColor = fluidState.colors[2];
    for (let i = 0; i < particles.length; i++) {
      const pt = particles[i];
      const dx = fluidState.px - pt.x;
      const dy = fluidState.py - pt.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 170 && dist > 1) {
        pt.vx += (dx / dist) * 0.018;
        pt.vy += (dy / dist) * 0.018;
      }

      pt.vx *= 0.985;
      pt.vy *= 0.985;
      pt.x += pt.vx;
      pt.y += pt.vy;

      if (pt.x < -10) pt.x = width + 10;
      if (pt.x > width + 10) pt.x = -10;
      if (pt.y < -10) pt.y = height + 10;
      if (pt.y > height + 10) pt.y = -10;

      const pc = fluidState.colors[pt.ci];
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${Math.round(pc.r)}, ${Math.round(pc.g)}, ${Math.round(pc.b)}, ${state.mode === 'dark' ? 0.55 : 0.45})`;
      ctx.fill();

      // Connect nearby particles to pointer
      if (dist < 150) {
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(fluidState.px, fluidState.py);
        ctx.strokeStyle = `rgba(${Math.round(lineColor.r)}, ${Math.round(lineColor.g)}, ${Math.round(lineColor.b)}, ${(1 - dist / 150) * 0.28})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

// --- 3. Spring Cursor Aura & Kinetic Text Morph ------------------------------

function initCursorAura() {
  const aura = $('#cursorAura');
  if (!aura || !window.matchMedia('(hover: hover)').matches) return;
  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let tx = x;
  let ty = y;

  window.addEventListener('pointermove', (e) => {
    tx = e.clientX;
    ty = e.clientY;
    aura.classList.add('is-visible');
    const interactive = e.target.closest('a, button, .swatch-card, .holo-card, .dock-item, .stack-item');
    aura.classList.toggle('is-hover', Boolean(interactive));
  });

  document.addEventListener('pointerleave', () => aura.classList.remove('is-visible'));

  function loop() {
    x += (tx - x) * 0.18;
    y += (ty - y) * 0.18;
    aura.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

function initTextMorph() {
  const el = $('#morphWord');
  if (!el) return;
  setInterval(() => {
    const words = I18N[state.lang].morphWords;
    state.morphIndex = (state.morphIndex + 1) % words.length;
    el.classList.add('is-morphing');
    setTimeout(() => {
      el.textContent = words[state.morphIndex];
      el.classList.remove('is-morphing');
    }, 300);
  }, 2800);
}

// --- 4. Click Particle Burst -------------------------------------------------

function spawnParticleBurst(e) {
  const p = getCurrentPalette();
  const colors = [p.modes[state.mode].primary, p.modes[state.mode].accent, p.modes[state.mode].accentSoft];
  const rect = e.currentTarget?.getBoundingClientRect?.();
  const originX = e?.clientX || (rect ? rect.left + rect.width / 2 : window.innerWidth / 2);
  const originY = e?.clientY || (rect ? rect.top + rect.height / 2 : window.innerHeight / 2);

  for (let i = 0; i < 16; i++) {
    const dot = document.createElement('span');
    dot.className = 'burst-particle';
    dot.style.left = `${originX}px`;
    dot.style.top = `${originY}px`;
    dot.style.background = colors[i % colors.length];
    document.body.appendChild(dot);

    const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.35;
    const dist = 40 + Math.random() * 54;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;

    dot.animate(
      [
        { transform: 'translate(-50%, -50%) scale(1.1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${(dy + 18).toFixed(1)}px)) scale(0)`, opacity: 0 },
      ],
      { duration: 580 + Math.random() * 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
    ).onfinish = () => dot.remove();
  }
}

// --- 5. Draggable 3D Card Stack (React Bits Stack) ---------------------------

function renderCardStack() {
  const container = $('#cardStack');
  if (!container) return;

  container.innerHTML = state.stackOrder
    .map((id, idx) => {
      const p = PALETTES.find((item) => item.id === id) || PALETTES[0];
      const depth = idx;
      const scale = 1 - depth * 0.055;
      const y = depth * 12;
      const rot = depth === 0 ? 0 : (depth % 2 === 0 ? -2.5 : 2.5);
      const z = 10 - depth;
      const bars = p.swatches
        .slice(0, 5)
        .map((s) => `<span style="background:${s.hex}"></span>`)
        .join('');
      return `
        <div class="stack-item" data-id="${p.id}" data-depth="${depth}"
             style="z-index:${z}; opacity:${1 - depth * 0.16}; transform:translateY(${y}px) scale(${scale}) rotate(${rot}deg)">
          <div class="stack-item-top">
            <span class="badge badge-soft">${state.lang === 'zh' ? p.moodZh.split('·')[0] : p.mood.split('·')[0]}</span>
            <code style="font-size:0.7rem;color:var(--floris-fg-muted)">${p.wcag.lightBody}:1 AAA</code>
          </div>
          <h4>${state.lang === 'zh' ? p.nameZh : p.name}</h4>
          <p>${state.lang === 'zh' ? p.descriptionZh : p.description}</p>
          <div class="stack-bar">${bars}</div>
        </div>
      `;
    })
    .join('');

  const topCard = container.querySelector('.stack-item[data-depth="0"]');
  if (!topCard) return;

  let startX = 0;
  let startY = 0;
  let dx = 0;
  let dy = 0;
  let dragging = false;

  topCard.addEventListener('pointerdown', (e) => {
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    topCard.classList.add('is-dragging');
    topCard.setPointerCapture(e.pointerId);
  });

  topCard.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    dx = e.clientX - startX;
    dy = e.clientY - startY;
    topCard.style.transform = `translate(${dx}px, ${dy}px) rotate(${(dx * 0.08).toFixed(1)}deg)`;
  });

  function finishDrag(e) {
    if (!dragging) return;
    dragging = false;
    topCard.classList.remove('is-dragging');
    if (Math.abs(dx) > 75) {
      const dir = dx > 0 ? 1 : -1;
      topCard.style.transform = `translate(${dir * 340}px, ${dy}px) rotate(${dir * 22}deg)`;
      topCard.style.opacity = '0';
      setTimeout(() => cycleStack(e), 220);
    } else {
      topCard.style.transform = 'translateY(0px) scale(1) rotate(0deg)';
    }
    dx = 0;
    dy = 0;
  }

  topCard.addEventListener('pointerup', finishDrag);
  topCard.addEventListener('pointercancel', finishDrag);
}

function cycleStack(event) {
  const [first, ...rest] = state.stackOrder;
  // Pull next unseen palette from PALETTES so all 8 rotate through
  const nextIdx = (PALETTES.findIndex((p) => p.id === rest[rest.length - 1]) + 1) % PALETTES.length;
  state.stackOrder = [...rest, PALETTES[nextIdx].id];
  renderCardStack();
  if (event) spawnParticleBurst(event);
}

// --- 6. 3D Layered Holo Specular Glare Card & macOS Dock ---------------------

function initHoloCard() {
  const card = $('#holoCard');
  const glare = $('#holoGlare');
  if (!card || !glare) return;

  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (py - 0.5) * -16;
    const ry = (px - 0.5) * 18;
    card.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
    glare.style.transform = `translate(${(px - 0.5) * 55}%, ${(py - 0.5) * 55}%)`;
  });

  card.addEventListener('pointerleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
}

function renderMacDock() {
  const dock = $('#macDock');
  if (!dock) return;

  dock.innerHTML = PALETTES.map((p) => {
    const active = p.id === state.themeId ? 'active' : '';
    const bg = `linear-gradient(135deg, ${p.swatches[0].hex} 0%, ${p.swatches[1].hex} 55%, ${p.swatches[5].hex} 100%)`;
    const label = state.lang === 'zh' ? p.nameZh : p.name;
    return `
      <button class="dock-item ${active}" data-id="${p.id}" style="background:${bg}" type="button" aria-label="${label}">
        <span class="dock-tooltip">${label}</span>
      </button>
    `;
  }).join('');

  const items = $$('#macDock .dock-item');
  items.forEach((item) => {
    item.addEventListener('click', (e) => {
      setTheme(item.dataset.id, e);
      spawnParticleBurst(e);
    });
  });

  dock.onpointermove = (e) => {
    items.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const dist = Math.abs(e.clientX - center);
      const factor = Math.max(0, 1 - dist / 140);
      const scale = 1 + Math.cos((1 - factor) * (Math.PI / 2)) * 0.52;
      item.style.transform = `translateY(${(factor * -14).toFixed(1)}px) scale(${scale.toFixed(3)})`;
    });
  };

  dock.onpointerleave = () => {
    items.forEach((item) => {
      item.style.transform = 'translateY(0px) scale(1)';
    });
  };
}

// --- 7. Interactive Mobile App Prototype (4 Screens + Dynamic Island) --------

let islandTimer;
function triggerDynamicIsland(message) {
  const island = $('#dynamicIsland');
  const text = $('#islandText');
  if (!island || !text) return;
  text.textContent = message;
  island.classList.add('is-expanded');
  clearTimeout(islandTimer);
  islandTimer = setTimeout(() => island.classList.remove('is-expanded'), 2200);
}

let gooeyStretchTimer;
function updateGooeyMobileTab(instant = false) {
  const bar = $('#phoneTabbar');
  const activeTab = $('#phoneTabbar .ios-tab.active');
  const mainBlob = $('#tabBlobMain');
  const trailBlob = $('#tabBlobTrail');
  if (!bar || !activeTab || !mainBlob || !trailBlob) return;

  const left = activeTab.offsetLeft;
  const width = activeTab.offsetWidth;

  if (instant) {
    mainBlob.style.transition = 'none';
    trailBlob.style.transition = 'none';
    mainBlob.style.width = `${width}px`;
    mainBlob.style.transform = `translateX(${left}px) scale(1, 1)`;
    trailBlob.style.width = `${width * 0.78}px`;
    trailBlob.style.transform = `translateX(${left + width * 0.11}px) scale(0.92, 0.88)`;
    requestAnimationFrame(() => {
      mainBlob.style.transition = '';
      trailBlob.style.transition = '';
    });
    return;
  }

  // Stretch mid-flight for visceral viscous liquid pull, then spring-settle!
  mainBlob.style.width = `${width}px`;
  mainBlob.style.transform = `translateX(${left}px) scale(1.14, 0.84)`;
  trailBlob.style.width = `${width * 0.82}px`;
  trailBlob.style.transform = `translateX(${left + width * 0.09}px) scale(1.24, 0.72)`;

  clearTimeout(gooeyStretchTimer);
  gooeyStretchTimer = setTimeout(() => {
    mainBlob.style.transform = `translateX(${left}px) scale(1, 1)`;
    trailBlob.style.transform = `translateX(${left + width * 0.11}px) scale(0.92, 0.88)`;
  }, 190);
}

function setMobileScreen(screenName) {
  state.mobileScreen = screenName;
  $$('.ios-screen').forEach((s) => s.classList.toggle('active', s.dataset.mscreen === screenName));
  $$('#phoneTabbar .ios-tab').forEach((t) => t.classList.toggle('active', t.dataset.target === screenName));
  updateGooeyMobileTab(false);
}

const MOBILE_STATS = {
  '7d': { pct: 86, delta: '+24%', sub: 'Weekly Goal', bars: [45, 72, 60, 95, 78, 66], labels: ['M', 'T', 'W', 'T', 'F', 'S'] },
  '30d': { pct: 92, delta: '+38%', sub: 'Monthly Goal', bars: [62, 70, 84, 76, 94, 88], labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'] },
  '90d': { pct: 79, delta: '+51%', sub: 'Quarter Goal', bars: [50, 64, 74, 82, 89, 96], labels: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'] },
};

const MOBILE_TRACKS = [
  { title: 'Morning Light & Rain', artist: 'Floris Studio · Track 1 / 3', badge: 'Spatial Soundscape · 24-bit' },
  { title: 'Quiet Courtyard Tea', artist: 'Floris Studio · Track 2 / 3', badge: 'Lo-Fi Acoustic · 48kHz' },
  { title: 'Midnight Editorial Drift', artist: 'Floris Studio · Track 3 / 3', badge: 'Deep Focus Synth · Lossless' },
];

function openMobileSheet(title, desc) {
  $('#mSheetTitle').textContent = title;
  $('#mSheetDesc').textContent = desc;
  $('#mSheetBackdrop')?.classList.add('open');
  $('#mBottomSheet')?.classList.add('open');
  $('#mBottomSheet')?.setAttribute('aria-hidden', 'false');
}

function closeMobileSheet() {
  $('#mSheetBackdrop')?.classList.remove('open');
  $('#mBottomSheet')?.classList.remove('open');
  $('#mBottomSheet')?.setAttribute('aria-hidden', 'true');
}

function renderMobileStats(rangeKey) {
  state.mobileRange = rangeKey;
  const d = MOBILE_STATS[rangeKey];
  const circum = 301.6;
  const offset = circum * (1 - d.pct / 100);
  const fill = $('#mRingFill');
  if (fill) fill.style.strokeDashoffset = String(offset.toFixed(1));
  $('#mRingPct').textContent = `${d.pct}%`;
  $('#mRingSub').textContent = d.sub;
  $('#mStatsDelta').textContent = d.delta;

  const maxVal = Math.max(...d.bars);
  $('#mMiniBars').innerHTML = d.bars
    .map((val, i) => {
      const hi = val === maxVal ? 'is-hi' : '';
      return `<div class="m-bar ${hi}" data-label="${d.labels[i]}" data-val="${val}"><span style="--bh:${val}%"></span><small>${d.labels[i]}</small></div>`;
    })
    .join('');

  const hiIdx = d.bars.indexOf(maxVal);
  $('#mBarReadout').textContent = `${d.labels[hiIdx]} · ${maxVal} pts`;

  $$('#mMiniBars .m-bar').forEach((bar) => {
    bar.addEventListener('click', () => {
      $$('#mMiniBars .m-bar').forEach((b) => b.classList.remove('is-hi'));
      bar.classList.add('is-hi');
      $('#mBarReadout').textContent = `${bar.dataset.label} · ${bar.dataset.val} pts`;
    });
  });
}

function renderMobileTrack() {
  const tr = MOBILE_TRACKS[state.trackIndex];
  $('#mTrackTitle').textContent = tr.title;
  $('#mTrackArtist').textContent = tr.artist;
  $('#mTrackBadge').textContent = tr.badge;
}

function applyMobileHomeFilter() {
  const q = ($('#mSearchInput')?.value || '').trim().toLowerCase();
  $$('#mCardList .m-feed-card').forEach((card) => {
    const matchCat = state.mobileFilter === 'all' || card.dataset.cat === state.mobileFilter;
    const matchText = !q || card.textContent.toLowerCase().includes(q);
    card.classList.toggle('is-hidden', !(matchCat && matchText));
  });
}

function initMobilePrototype() {
  $$('#phoneTabbar .ios-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      closeMobileSheet();
      setMobileScreen(tab.dataset.target);
    });
  });

  // Search & Filter chips
  $('#mSearchInput')?.addEventListener('input', applyMobileHomeFilter);
  $$('#mFilterRow .m-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      $$('#mFilterRow .m-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      state.mobileFilter = chip.dataset.filter;
      applyMobileHomeFilter();
    });
  });

  // Card click -> Bottom Sheet
  $$('#mCardList .m-feed-card').forEach((card) => {
    card.addEventListener('click', () => {
      openMobileSheet(card.dataset.sheetTitle, card.dataset.sheetDesc);
    });
  });

  $('#mFabBtn')?.addEventListener('click', () => {
    openMobileSheet(
      state.lang === 'zh' ? '新建主题卡片' : 'Quick Create Token',
      state.lang === 'zh'
        ? '这是一个原生质感 iOS 底部抽屉（Bottom Sheet），带背景高斯模糊、顶部手势条与弹簧入场动画。'
        : 'A native-feeling iOS Bottom Sheet with backdrop blur, grab handle, and spring physics.'
    );
  });

  $('#mSheetClose')?.addEventListener('click', closeMobileSheet);
  $('#mSheetBackdrop')?.addEventListener('click', closeMobileSheet);
  $('#mSheetAction')?.addEventListener('click', () => {
    closeMobileSheet();
    triggerDynamicIsland(state.lang === 'zh' ? '操作已确认 ✓' : 'Action Confirmed ✓');
  });

  // Stats 7D / 30D / 90D
  $$('#mRangeTabs .m-range-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#mRangeTabs .m-range-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderMobileStats(btn.dataset.range);
    });
  });
  renderMobileStats('7d');

  // Player controls
  $('#mScrub')?.addEventListener('input', (e) => {
    const sec = Number(e.target.value);
    const mm = String(Math.floor(sec / 60)).padStart(2, '0');
    const ss = String(sec % 60).padStart(2, '0');
    $('#mTimeNow').textContent = `${mm}:${ss}`;
  });

  $('#mPrevTrack')?.addEventListener('click', () => {
    state.trackIndex = (state.trackIndex - 1 + MOBILE_TRACKS.length) % MOBILE_TRACKS.length;
    renderMobileTrack();
    triggerDynamicIsland(MOBILE_TRACKS[state.trackIndex].title);
  });

  $('#mNextTrack')?.addEventListener('click', () => {
    state.trackIndex = (state.trackIndex + 1) % MOBILE_TRACKS.length;
    renderMobileTrack();
    triggerDynamicIsland(MOBILE_TRACKS[state.trackIndex].title);
  });

  $('#mLikeBtn')?.addEventListener('click', () => {
    state.isLiked = !state.isLiked;
    $('#mLikeBtn').textContent = state.isLiked ? '♥' : '♡';
    $('#mLikeBtn').classList.toggle('is-liked', state.isLiked);
    triggerDynamicIsland(state.isLiked ? 'Saved to Favorites ♥' : 'Removed from Favorites');
  });

  $('#mPlayBtn')?.addEventListener('click', () => {
    state.isPlaying = !state.isPlaying;
    $('#mPlayBtn').textContent = state.isPlaying ? '❚❚' : '▶';
    $('#mEqBars')?.classList.toggle('is-paused', !state.isPlaying);
    triggerDynamicIsland(state.isPlaying ? 'Playing Focus Audio' : 'Audio Paused');
  });

  // Radius switcher inside phone
  $$('#mRadiusTabs .m-range-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#mRadiusTabs .m-range-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      $('#phoneScreen')?.setAttribute('data-radius', btn.dataset.rad);
      triggerDynamicIsland(`Radius: ${btn.dataset.rad.toUpperCase()}`);
    });
  });

  // Companion panel triggers
  $('#triggerIslandBtn')?.addEventListener('click', () => {
    const p = getCurrentPalette();
    triggerDynamicIsland(state.lang === 'zh' ? `已切换 ${p.nameZh}` : `${p.name} Active`);
  });

  $('#openDemoSheetBtn')?.addEventListener('click', () => {
    setMobileScreen('home');
    openMobileSheet(
      state.lang === 'zh' ? 'iOS 底部抽屉交互演示' : 'Interactive Bottom Sheet',
      state.lang === 'zh'
        ? '移动端高频交互组件：支持点击遮罩关闭、圆角自适应主题、全透明毛玻璃背景。'
        : 'High-frequency mobile pattern with backdrop blur, adaptive theme surfaces, and spring motion.'
    );
  });

  $('#mNotifyBtn')?.addEventListener('click', () => {
    triggerDynamicIsland(state.lang === 'zh' ? 'WCAG AAA 对比度已通过' : 'WCAG AAA Verified');
  });

  $('#mobileApplyBtn')?.addEventListener('click', () => {
    triggerDynamicIsland(state.lang === 'zh' ? '移动端令牌已同步 ✓' : 'Mobile Tokens Synced ✓');
  });

  $('#cycleMobileScreenBtn')?.addEventListener('click', () => {
    closeMobileSheet();
    const order = ['home', 'stats', 'player', 'settings'];
    const next = order[(order.indexOf(state.mobileScreen) + 1) % order.length];
    setMobileScreen(next);
  });

  // Glass Material Mode Switcher (Liquid Glass vs Frosted Glass)
  $$('#glassModeBar .glass-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#glassModeBar .glass-mode-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const screen = $('#phoneScreen');
      screen?.classList.remove('glass-mode-liquid', 'glass-mode-frosted');
      screen?.classList.add(`glass-mode-${btn.dataset.gmode}`);
      triggerDynamicIsland(btn.dataset.gmode === 'liquid' ? 'Liquid Glass Refraction' : 'Frosted Blur Glass');
    });
  });

  // Draggable Liquid Glass Droplet Lens inside Phone Screen
  const lens = $('#liquidLens');
  const screenEl = $('#phoneScreen');
  if (lens && screenEl) {
    let dragging = false;
    let ox = 0;
    let oy = 0;
    lens.addEventListener('pointerdown', (e) => {
      dragging = true;
      const lr = lens.getBoundingClientRect();
      ox = e.clientX - lr.left;
      oy = e.clientY - lr.top;
      lens.setPointerCapture(e.pointerId);
    });
    lens.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const sr = screenEl.getBoundingClientRect();
      const x = Math.max(8, Math.min(sr.width - lens.offsetWidth - 8, e.clientX - sr.left - ox));
      const y = Math.max(46, Math.min(sr.height - lens.offsetHeight - 78, e.clientY - sr.top - oy));
      lens.style.left = `${x}px`;
      lens.style.top = `${y}px`;
      lens.style.right = 'auto';
    });
    lens.addEventListener('pointerup', () => { dragging = false; });
    lens.addEventListener('pointercancel', () => { dragging = false; });
  }

  $('#mobileModeBtn')?.addEventListener('click', (e) => toggleMode(e));

  $('#mobileDarkSwitch')?.addEventListener('change', (e) => {
    if ((e.target.checked && state.mode !== 'dark') || (!e.target.checked && state.mode !== 'light')) {
      toggleMode(e);
    }
  });
}

// --- 8. AI Prompt Studio (Concrete Engineering-Grade Prompts) ----------------

function generateAiPrompt(type) {
  const p = getCurrentPalette();
  const l = p.modes.light;
  const d = p.modes.dark;
  const isZh = state.lang === 'zh';

  if (type === 'web') {
    return isZh
      ? `# Floris UI 网页端 UI/UX 与动效工程提示词（主题：${p.nameZh}）

请你作为资深前端架构师与交互设计师，严格遵循以下 **色彩系统、排版比例、动效参数与禁用红线** 来实现本网页：

## 1. 语义化色彩令牌（Light / Dark 双模式）
- Light 模式：
  - 画布 \`bg: ${l.bg}\` | 卡片 \`surface: ${l.surface}\` | 次级底色 \`surfaceAlt: ${l.surfaceAlt}\` | 轻染色 \`surfaceTint: ${l.surfaceTint}\`
  - 主文字 \`fg: ${l.fg}\` | 次级文字 \`fgMuted: ${l.fgMuted}\` | 边框 \`border: ${l.border}\` | 聚焦环 \`ring: ${l.ring}\`
  - 主按钮 \`primary: ${l.primary}\` (字色 \`${l.primaryFg}\`) | 次按钮 \`secondary: ${l.secondary}\` (字色 \`${l.secondaryFg}\`) | 点睛 \`accent: ${l.accent}\` | 柔光 \`accentSoft: ${l.accentSoft}\`
- Dark 模式：
  - 画布 \`bg: ${d.bg}\` | 卡片 \`surface: ${d.surface}\` | 主文字 \`fg: ${d.fg}\` | 次级文字 \`fgMuted: ${d.fgMuted}\` | 边框 \`border: ${d.border}\`
  - 主按钮 \`primary: ${d.primary}\` (字色 \`${d.primaryFg}\`) | 点睛 \`accent: ${d.accent}\`

## 2. 排版、圆角与可访问性硬指标
- 字体组合：展示标题用衬线体（Cormorant Garamond / Noto Serif SC），UI 正文用无衬线体（Plus Jakarta Sans / Noto Sans SC），数字指标与代码用 JetBrains Mono 并开启 \`font-variant-numeric: tabular-nums\`。
- 对比度红线：正文与背景 >= 7:1（WCAG AAA），按钮文字 >= 4.5:1（WCAG AA）；浅粉/浅绿/暖黄等高明度色仅作背景、徽章或装饰，绝不直接做浅底文字。

## 3. 可直接落地的微交互与动效参数
- **缓动曲线**：全局弹簧缓动统一 \`cubic-bezier(0.22, 1, 0.36, 1)\`（若用 Framer Motion 则使用 \`type: "spring", stiffness: 380, damping: 30\`）。
- **主题/明暗切换**：使用 \`document.startViewTransition()\` 从点击坐标 \`(clientX, clientY)\` 触发 \`clip-path: circle(0px -> maxRadius)\` 的 650ms 圆形波纹扩散过渡。
- **卡片交互层次**：悬停卡片监听 \`pointermove\` 更新 \`--spot-x / --spot-y\` 渲染 \`360px\` 主题色径向聚光灯；重点容器添加 \`1.5px\` 旋转 \`conic-gradient\` 流光边框；3D 展示卡使用 \`perspective: 1000px\` + 最大 \`±12deg\` 倾斜与 \`translateZ\` 分层。
- **入场与导航**：Tab 切换采用滑动胶囊指示器（动态同步 \`offsetWidth\` 与 \`offsetLeft\`）；区块滚动入场用 \`IntersectionObserver\` 做 \`opacity: 0; filter: blur(8px); translateY(16px)\` 错峰渐显（间隔 60ms），并兼容 \`prefers-reduced-motion\`。

## 4. 严禁踩坑（Anti-Patterns）
- 严禁使用纯黑 \`#000000\`、刺眼纯白 \`#FFFFFF\` 大背景、或默认蓝紫霓虹渐变；严禁在 375px 窄屏出现横向滚动条。`
      : `# Floris UI — Production Web UI/UX & Motion Prompt (Theme: ${p.name})

Act as a principal frontend engineer and interaction designer. Build this web app strictly following these color tokens, typography rules, and concrete motion specs:

## 1. Semantic Color Tokens (Light & Dark)
- Light: bg \`${l.bg}\`, surface \`${l.surface}\`, surfaceAlt \`${l.surfaceAlt}\`, fg \`${l.fg}\`, fgMuted \`${l.fgMuted}\`, primary \`${l.primary}\` (fg \`${l.primaryFg}\`), secondary \`${l.secondary}\` (fg \`${l.secondaryFg}\`), accent \`${l.accent}\`, accentSoft \`${l.accentSoft}\`, border \`${l.border}\`, ring \`${l.ring}\`.
- Dark: bg \`${d.bg}\`, surface \`${d.surface}\`, fg \`${d.fg}\`, fgMuted \`${d.fgMuted}\`, primary \`${d.primary}\` (fg \`${d.primaryFg}\`), accent \`${d.accent}\`, border \`${d.border}\`.

## 2. Typography & Accessibility
- Display serif (Cormorant Garamond / Noto Serif SC) + geometric sans (Plus Jakarta Sans) + JetBrains Mono with \`tabular-nums\` for KPIs.
- Keep body contrast >= 7:1 (WCAG AAA) and interactive CTA contrast >= 4.5:1 (WCAG AA). Never place pastel hues as text on light backgrounds.

## 3. Concrete Micro-Interaction Specifications
- **Spring Physics**: Standardize transitions on \`cubic-bezier(0.22, 1, 0.36, 1)\` (or Framer Motion \`stiffness: 380, damping: 30\`).
- **Theme Ripple**: Trigger \`document.startViewTransition()\` with a radial \`clip-path: circle(0px -> maxRadius at x y)\` over 650ms from the pointer click origin.
- **Tactile Cards**: Track \`pointermove\` for a \`360px\` radial spotlight tinted with \`accentSoft\`; apply a \`1.5px\` rotating \`conic-gradient\` border beam on hero/featured containers.
- **Navigation & Scroll**: Animate active tab indicators via sliding pill geometry (\`offsetLeft\` / \`offsetWidth\`); reveal sections with \`IntersectionObserver\` (\`blur(8px) + translateY(16px)\` -> clear, 60ms stagger) respecting \`prefers-reduced-motion\`.

## 4. Guardrails
- Never use pure \`#000000\`, neon gradients, or uncalibrated default grays. Ensure zero horizontal overflow down to 360px viewport width.`;
  }

  if (type === 'mobile') {
    return isZh
      ? `# Floris UI 移动端 App 工程设计提示词（iOS / Android / 小程序 · 主题：${p.nameZh}）

请基于 **Floris UI — ${p.name}** 色彩与人机交互规范，实现一套原生手感的移动端 App（适配 SwiftUI / Flutter / React Native / UniApp）：

## 1. 移动端明暗双模式令牌
- Light（日光高可读）：bg \`${l.bg}\` | card \`${l.surface}\` | fg \`${l.fg}\` | fgMuted \`${l.fgMuted}\` | primary \`${l.primary}\` (字色 \`${l.primaryFg}\`) | accent \`${l.accent}\` | border \`${l.border}\`
- Dark（低眩光 OLED 友好）：bg \`${d.bg}\` | card \`${d.surface}\` | fg \`${d.fg}\` | primary \`${d.primary}\` (字色 \`${d.primaryFg}\`) | accent \`${d.accent}\` | border \`${d.border}\`

## 2. 移动端布局与原生组件规范
- **安全区与热区**：顶部适配状态栏/灵动岛、底部适配 Home Indicator 安全区；所有按钮与图标热区 >= \`44×44pt\`；卡片圆角统一 \`18~22pt\`。
- **底部导航**：悬浮毛玻璃胶囊 Tab 栏（\`backdrop-filter: blur(20px)\`），激活态采用 \`primary\` 胶囊高亮，切换页面使用 \`280ms\` 轻位移 + 淡入过渡。
- **抽屉与反馈**：详情/快捷操作优先使用底部弹出抽屉（Bottom Sheet：顶部 38×4pt 手势条 + 背景高斯模糊遮罩 + 弹簧上滑 \`cubic-bezier(0.22, 1, 0.36, 1)\`）；状态提醒使用顶部胶囊轻提示（2.2s 自动收起）。
- **按压反馈**：所有可点击卡片与按钮必须有 \`active: scale(0.97)\` 的即时按压阻尼反馈。`
      : `# Floris UI — Mobile App UI/UX Prompt (SwiftUI / Flutter / React Native · Theme: ${p.name})

Build a native-feeling mobile interface strictly using **Floris UI — ${p.name}**:

## 1. Mobile Semantic Tokens
- Light: bg \`${l.bg}\`, card \`${l.surface}\`, text \`${l.fg}\`, muted \`${l.fgMuted}\`, primary \`${l.primary}\` (fg \`${l.primaryFg}\`), accent \`${l.accent}\`, border \`${l.border}\`.
- Dark (OLED low-glare): bg \`${d.bg}\`, card \`${d.surface}\`, text \`${d.fg}\`, primary \`${d.primary}\` (fg \`${d.primaryFg}\`), accent \`${d.accent}\`, border \`${d.border}\`.

## 2. Native Mobile UX & Motion Rules
- **Ergonomics**: Minimum \`44×44pt\` touch targets, \`18–22pt\` card radii, full top/bottom safe-area insets.
- **Navigation**: Floating frosted-glass bottom tab bar (\`backdrop-filter: blur(20px)\`) with active pill highlight and smooth \`280ms\` screen cross-fade.
- **Sheets & Feedback**: Present detail views in spring-animated Bottom Sheets (38×4pt drag handle + dimmed blur backdrop); surface alerts via expandable top pill banners.
- **Tactile Press**: Apply \`scale(0.97)\` press feedback on all tappable cards and CTAs.`;
  }

  return `# .cursorrules / AGENTS.md — Floris UI Design & Motion Rules
# Active Theme: ${p.name} (${p.id})

When generating or editing any UI code in this repository, strictly enforce:
1. Semantic Tokens Only:
   - Light: bg=${l.bg}, surface=${l.surface}, fg=${l.fg}, fgMuted=${l.fgMuted}, primary=${l.primary}, primaryFg=${l.primaryFg}, accent=${l.accent}, border=${l.border}
   - Dark:  bg=${d.bg}, surface=${d.surface}, fg=${d.fg}, fgMuted=${d.fgMuted}, primary=${d.primary}, primaryFg=${d.primaryFg}, accent=${d.accent}, border=${d.border}
   - Never hardcode #000000, #FFFFFF backgrounds, or uncalibrated default blues/grays.
2. Accessibility: Body text >= 7:1 (WCAG AAA), interactive CTAs >= 4.5:1 (WCAG AA), visible focus rings (--floris-ring).
3. Motion Physics: Use spring easing cubic-bezier(0.22, 1, 0.36, 1) (Framer Motion stiffness: 380, damping: 30), View Transitions circular ripple for theme toggles, and respect prefers-reduced-motion.
4. Mobile Quality: >= 44px touch targets, Bottom Sheet drawers for secondary actions, zero horizontal overflow at 360px width.`;
}

function renderPromptOutput() {
  $('#promptOutput').textContent = generateAiPrompt(state.promptType);
}

// --- Renderers ---------------------------------------------------------------

function renderThemePills() {
  const container = $('#themePills');
  container.innerHTML = PALETTES.map((p) => {
    const active = p.id === state.themeId ? 'active' : '';
    const dots = p.swatches
      .slice(0, 4)
      .map((s) => `<span style="background:${s.hex}"></span>`)
      .join('');
    const title = state.lang === 'zh' ? p.nameZh : p.name;
    return `
      <button class="theme-pill ${active}" data-id="${p.id}" role="tab" aria-selected="${p.id === state.themeId}">
        <span>${title}</span>
        <span class="pill-dots">${dots}</span>
      </button>
    `;
  }).join('');

  $$('.theme-pill').forEach((btn) => {
    btn.addEventListener('click', (e) => setTheme(btn.dataset.id, e));
  });
}

function renderPaletteInspector() {
  const p = getCurrentPalette();
  const isZh = state.lang === 'zh';

  $('#activeThemeMeta').textContent = isZh ? `${p.nameZh} · ${p.moodZh}` : `${p.name} · ${p.mood}`;
  $('#paletteHeading').textContent = isZh ? `${p.nameZh} · ${p.name}` : p.name;
  $('#paletteDesc').textContent = isZh ? p.descriptionZh : p.description;

  const bodyRatio = state.mode === 'light' ? p.wcag.lightBody : p.wcag.darkBody;
  const primaryRatio = state.mode === 'light' ? p.wcag.lightPrimary : p.wcag.darkPrimary;
  $('#wcagSummary').innerHTML = `
    <span class="wcag-pill">Body Text <strong>${bodyRatio}:1 AAA</strong></span>
    <span class="wcag-pill">Primary CTA <strong>${primaryRatio}:1 ${primaryRatio >= 7 ? 'AAA' : 'AA'}</strong></span>
  `;
  $('#saasContrastValue').textContent = `${bodyRatio}:1`;
  $('#mobileSpecContrast').textContent = `${p.wcag.lightBody}:1 / ${p.wcag.darkBody}:1`;

  $('#holoThemeTag').textContent = p.id;
  $('#holoSwatches').innerHTML = p.swatches
    .slice(0, 5)
    .map((s) => `<span style="background:${s.hex}" title="${s.name} ${s.hex}"></span>`)
    .join('');

  $('#swatchGrid').innerHTML = p.swatches
    .map((s) => {
      const ink = isDarkHex(s.hex) ? '#FAF9F5' : '#1E1C1A';
      return `
        <div class="swatch-card" data-hex="${s.hex}" title="Click to copy ${s.hex}">
          <div class="swatch-color" style="background:${s.hex}; color:${ink}">
            <span class="swatch-role">${s.role}</span>
            <span class="swatch-hex">${s.hex}</span>
          </div>
          <div class="swatch-info">
            <div class="swatch-name">${s.name}</div>
            <div class="swatch-zh">${s.nameZh}</div>
          </div>
        </div>
      `;
    })
    .join('');

  $$('.swatch-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      copyText(card.dataset.hex, card.dataset.hex);
      spawnParticleBurst(e);
    });
  });

  const t = p.modes[state.mode];
  const semanticItems = [
    ['--floris-bg', t.bg],
    ['--floris-surface', t.surface],
    ['--floris-primary', t.primary],
    ['--floris-accent', t.accent],
    ['--floris-fg', t.fg],
  ];
  $('#editorialTokenList').innerHTML = semanticItems
    .map(
      ([name, val]) => `
      <li>
        <span class="token-mini-left">
          <span class="token-dot" style="background:${val}"></span>
          <code>${name}</code>
        </span>
        <code>${val}</code>
      </li>
    `
    )
    .join('');

  // Mobile prototype sync
  $('#mobileThemeTitle').textContent = isZh ? p.nameZh : p.name;
  $('#mobileContrastValue').textContent = `${bodyRatio}:1`;
  $('#mobileSwatches').innerHTML = p.swatches
    .map((s) => `<span style="background:${s.hex}" title="${s.name} (${s.hex})"></span>`)
    .join('');
  const themeGrid = $('#mThemeGrid');
  if (themeGrid) {
    themeGrid.innerHTML = PALETTES.map((item) => {
      const act = item.id === state.themeId ? 'active' : '';
      const bg = `linear-gradient(135deg, ${item.swatches[0].hex}, ${item.swatches[5].hex})`;
      return `<button class="m-theme-dot ${act}" data-id="${item.id}" style="background:${bg}" type="button" title="${item.name}"></button>`;
    }).join('');
    $$('#mThemeGrid .m-theme-dot').forEach((btn) => {
      btn.addEventListener('click', (e) => setTheme(btn.dataset.id, e));
    });
  }
  const darkSw = $('#mobileDarkSwitch');
  if (darkSw) darkSw.checked = state.mode === 'dark';

  const chips = p.swatches
    .map(
      (s) => `
      <span class="marquee-chip">
        <span class="marquee-swatch" style="background:${s.hex}"></span>
        ${s.name} · ${s.hex} · ${s.role}
      </span>
    `
    )
    .join('');
  $('#marqueeTrack').innerHTML = chips + chips + chips;
}

function generateSnippet(format) {
  const p = getCurrentPalette();
  const t = p.modes[state.mode];

  if (format === 'css') {
    return `/* Floris UI — ${p.name} (${state.mode}) */
[data-theme="${p.id}"][data-mode="${state.mode}"] {
  --floris-bg: ${t.bg};
  --floris-surface: ${t.surface};
  --floris-surface-alt: ${t.surfaceAlt};
  --floris-fg: ${t.fg};
  --floris-fg-muted: ${t.fgMuted};
  --floris-primary: ${t.primary};
  --floris-primary-fg: ${t.primaryFg};
  --floris-secondary: ${t.secondary};
  --floris-accent: ${t.accent};
  --floris-border: ${t.border};
  --floris-ring: ${t.ring};
}`;
  }

  if (format === 'tailwind') {
    return `/* Tailwind CSS v4 (@theme) — ${p.name} (${state.mode}) */
@import "tailwindcss";

@theme {
  --color-background: ${t.bg};
  --color-surface: ${t.surface};
  --color-foreground: ${t.fg};
  --color-muted-foreground: ${t.fgMuted};
  --color-primary: ${t.primary};
  --color-primary-foreground: ${t.primaryFg};
  --color-secondary: ${t.secondary};
  --color-accent: ${t.accent};
  --color-border: ${t.border};
}`;
  }

  if (format === 'shadcn') {
    const hsl = (hex) => rgbToHsl(hexToRgb(hex));
    return `/* shadcn/ui globals.css — ${p.name} (${state.mode}) */
${state.mode === 'dark' ? '.dark' : ':root'} {
  --background: ${hsl(t.bg)};
  --foreground: ${hsl(t.fg)};
  --card: ${hsl(t.surface)};
  --card-foreground: ${hsl(t.fg)};
  --primary: ${hsl(t.primary)};
  --primary-foreground: ${hsl(t.primaryFg)};
  --secondary: ${hsl(t.secondary)};
  --secondary-foreground: ${hsl(t.secondaryFg)};
  --muted: ${hsl(t.surfaceAlt)};
  --muted-foreground: ${hsl(t.fgMuted)};
  --accent: ${hsl(t.accent)};
  --accent-foreground: ${hsl(t.accentFg)};
  --border: ${hsl(t.border)};
  --ring: ${hsl(t.ring)};
}`;
  }

  return JSON.stringify(
    {
      theme: p.id,
      name: p.name,
      mode: state.mode,
      semantic: t,
      swatches: p.swatches.map(({ name, hex, role }) => ({ name, hex, role })),
    },
    null,
    2
  );
}

function renderCodeOutput() {
  $('#codeOutput').textContent = generateSnippet(state.codeFormat);
}

function applyLanguage() {
  const dict = I18N[state.lang];
  $$('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  const morphEl = $('#morphWord');
  if (morphEl) morphEl.textContent = dict.morphWords[state.morphIndex % dict.morphWords.length];
  renderThemePills();
  renderMacDock();
  renderCardStack();
  renderPaletteInspector();
  renderPromptOutput();
  updateTabIndicator();
}

function setTheme(id, event) {
  runWithCircularRipple(event, () => {
    state.themeId = id;
    root.setAttribute('data-theme', id);
    syncFluidColors();
    syncShaderColors();
    renderThemePills();
    renderMacDock();
    renderPaletteInspector();
    renderPromptOutput();
    renderCodeOutput();
    const p = getCurrentPalette();
    triggerDynamicIsland(state.lang === 'zh' ? `已切换 ${p.nameZh}` : `${p.name}`);
  });
}

function toggleMode(event) {
  runWithCircularRipple(event, () => {
    state.mode = state.mode === 'light' ? 'dark' : 'light';
    root.setAttribute('data-mode', state.mode);
    $('#modeLabel').textContent = state.mode === 'light' ? 'Light' : 'Dark';
    $('#modeIcon').textContent = state.mode === 'light' ? '◐' : '◑';
    syncFluidColors();
    syncShaderColors();
    renderPaletteInspector();
    renderPromptOutput();
    renderCodeOutput();
  });
}

// --- Supporting Interactions -------------------------------------------------

function initSpotlight() {
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.spotlight-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  });
}

function initMagneticButtons() {
  $$('.magnetic').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
      btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  $$('.scroll-reveal').forEach((el) => observer.observe(el));
}

function updateTabIndicator() {
  const activeTab = $('#templateTabs .seg-tab.active');
  const indicator = $('#templateIndicator');
  if (!activeTab || !indicator) return;
  indicator.style.width = `${activeTab.offsetWidth}px`;
  indicator.style.transform = `translateX(${activeTab.offsetLeft - 4}px)`;
}

function animateTickers() {
  $$('[data-ticker]').forEach((el) => {
    const target = Number(el.dataset.ticker);
    const suffix = el.dataset.suffix || '';
    const isFloat = String(target).includes('.');
    const duration = 650;
    const start = performance.now();
    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      el.textContent = isFloat
        ? `${val.toFixed(1)}${suffix}`
        : `${Math.round(val).toLocaleString()}${suffix}`;
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
}

function initTabs() {
  $$('#templateTabs .seg-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('#templateTabs .seg-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      updateTabIndicator();

      const target = tab.dataset.tab;
      $$('.template-panel').forEach((panel) => {
        panel.classList.toggle('active', panel.dataset.panel === target);
      });
      if (target === 'saas') animateTickers();
    });
  });

  window.addEventListener('resize', updateTabIndicator);
}

function initCodeAndPromptTabs() {
  $$('#codeTabs .code-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('#codeTabs .code-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      state.codeFormat = tab.dataset.format;
      renderCodeOutput();
    });
  });

  $('#copyCodeBtn').addEventListener('click', (e) => {
    copyText($('#codeOutput').textContent, `${state.codeFormat.toUpperCase()} tokens`);
    spawnParticleBurst(e);
  });

  $$('#promptTabs .code-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('#promptTabs .code-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      state.promptType = tab.dataset.prompt;
      renderPromptOutput();
    });
  });

  $('#copyPromptBtn').addEventListener('click', (e) => {
    copyText($('#promptOutput').textContent, 'AI Prompt');
    spawnParticleBurst(e);
  });
}

// --- Boot --------------------------------------------------------------------

$('#modeToggle').addEventListener('click', toggleMode);
$('#langToggle').addEventListener('click', () => {
  state.lang = state.lang === 'en' ? 'zh' : 'en';
  applyLanguage();
});
$('#nextStackBtn')?.addEventListener('click', (e) => cycleStack(e));

$$('.burst-btn').forEach((btn) => {
  btn.addEventListener('click', (e) => spawnParticleBurst(e));
});

syncFluidColors();
applyLanguage();
renderCodeOutput();
initFluidCanvas();
initCursorAura();
initTextMorph();
initHoloCard();
initMobilePrototype();
initSpotlight();
initMagneticButtons();
initScrollReveal();
initTabs();
initCodeAndPromptTabs();
// --- Real-Time WebGL GLSL Shader Studio (Silk Fluid / Liquid Chrome / MetaBalls) ---

const shaderState = {
  mode: 0,
  mx: 0.5,
  my: 0.5,
  tmx: 0.5,
  tmy: 0.5,
  c1: [0.91, 0.61, 0.69],
  c2: [0.95, 0.95, 0.91],
  c3: [0.29, 0.22, 0.18],
  c4: [0.79, 0.42, 0.52],
  tc1: [0.91, 0.61, 0.69],
  tc2: [0.95, 0.95, 0.91],
  tc3: [0.29, 0.22, 0.18],
  tc4: [0.79, 0.42, 0.52],
};

function syncShaderColors() {
  const p = getCurrentPalette();
  const s = p.swatches;
  const toVec = (hex) => {
    const { r, g, b } = hexToRgb(hex);
    return [r / 255, g / 255, b / 255];
  };
  shaderState.tc1 = toVec(s[0].hex);
  shaderState.tc2 = toVec(s[1].hex);
  shaderState.tc3 = toVec(s[5].hex);
  shaderState.tc4 = toVec(s[6].hex);
}

function initWebGLShaderStudio() {
  const canvas = $('#shaderCanvas');
  if (!canvas) return;
  const gl = canvas.getContext('webgl', { preserveDrawingBuffer: true, antialias: true });
  if (!gl) return;

  const vsSrc = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const fsSrc = `
    precision highp float;
    varying vec2 v_uv;
    uniform vec2 u_res;
    uniform float u_time;
    uniform vec2 u_mouse;
    uniform float u_mode;
    uniform vec3 u_c1;
    uniform vec3 u_c2;
    uniform vec3 u_c3;
    uniform vec3 u_c4;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p = rot * p * 2.02;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = v_uv;
      float aspect = u_res.x / max(u_res.y, 1.0);
      vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
      vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);
      float t = u_time * 0.42;

      vec3 col = vec3(0.0);

      if (u_mode < 0.5) {
        // Mode 0: Silk Fluid Domain Warping
        vec2 q = vec2(fbm(p * 1.6 + vec2(t, -t * 0.6)), fbm(p * 1.6 + vec2(-t * 0.5, t * 0.9)));
        float md = length(p - m);
        q += (p - m) * exp(-md * 3.2) * 0.65;
        float f = fbm(p * 2.1 + q * 2.4 + vec2(t * 0.4, 0.0));
        col = mix(u_c4, u_c3, smoothstep(0.1, 0.55, f));
        col = mix(col, u_c1, smoothstep(0.35, 0.78, f + q.x * 0.35));
        col = mix(col, u_c2, smoothstep(0.62, 0.95, f * 1.1 + q.y * 0.25));
        // Subtle silk sheen
        float sheen = pow(clamp(dot(normalize(vec3(q, 0.6)), normalize(vec3(0.4, 0.6, 1.0))), 0.0, 1.0), 6.0);
        col += sheen * 0.14;
      } else if (u_mode < 1.5) {
        // Mode 1: Liquid Chrome (React Bits inspired specular wave distortion)
        vec2 z = p * 2.2;
        float md = length(p - m);
        z += (p - m) * sin(md * 14.0 - u_time * 4.0) * exp(-md * 3.0) * 0.28;
        for (float i = 1.0; i < 6.0; i++) {
          z.x += 0.55 / i * cos(i * 2.2 * z.y + u_time * 0.7 + i);
          z.y += 0.55 / i * cos(i * 2.2 * z.x + u_time * 0.6 - i);
        }
        float w = 0.5 + 0.5 * sin(z.x + z.y);
        float w2 = 0.5 + 0.5 * cos(z.x * 1.3 - z.y * 1.1);
        col = mix(u_c4, u_c1, w);
        col = mix(col, u_c2, pow(w2, 2.2));
        float spec = pow(clamp(w * w2, 0.0, 1.0), 4.0);
        col += (u_c2 + vec3(0.35)) * spec * 0.55;
      } else {
        // Mode 2: Viscous Glowing MetaBalls following pointer
        float field = 0.0;
        vec3 accCol = vec3(0.0);
        for (int i = 0; i < 6; i++) {
          float fi = float(i);
          vec2 pos = (i == 0)
            ? m
            : vec2(sin(t * (0.9 + fi * 0.21) + fi * 1.7) * 0.58, cos(t * (0.7 + fi * 0.19) + fi * 2.3) * 0.34);
          float r = (i == 0) ? 0.17 : (0.12 + 0.03 * sin(fi * 2.0 + t));
          float d = length(p - pos) + 0.001;
          float contrib = (r * r) / (d * d);
          field += contrib;
          vec3 bc = (mod(fi, 3.0) < 0.5) ? u_c1 : ((mod(fi, 3.0) < 1.5) ? u_c2 : u_c3);
          accCol += bc * contrib;
        }
        vec3 baseBg = mix(u_c4 * 0.55, u_c3 * 0.4, uv.y);
        vec3 ballCol = accCol / max(field, 0.001);
        float edge = smoothstep(0.85, 1.35, field);
        float rim = smoothstep(0.75, 1.05, field) - smoothstep(1.05, 1.65, field);
        col = mix(baseBg, ballCol, edge) + rim * (u_c2 * 0.55 + vec3(0.25));
      }

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return sh;
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');
  const uMode = gl.getUniformLocation(prog, 'u_mode');
  const uC1 = gl.getUniformLocation(prog, 'u_c1');
  const uC2 = gl.getUniformLocation(prog, 'u_c2');
  const uC3 = gl.getUniformLocation(prog, 'u_c3');
  const uC4 = gl.getUniformLocation(prog, 'u_c4');

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  resize();
  new ResizeObserver(resize).observe(canvas);

  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    shaderState.tmx = (e.clientX - r.left) / Math.max(r.width, 1);
    shaderState.tmy = 1.0 - (e.clientY - r.top) / Math.max(r.height, 1);
  });

  $$('#shaderModePills .shader-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#shaderModePills .shader-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      shaderState.mode = Number(btn.dataset.smode);
      const captions = [
        'Move cursor to warp live palette silk fluid',
        'Liquid Chrome specular waves reacting to pointer',
        'Viscous MetaBalls merging & tracking your cursor',
      ];
      $('#shaderCaption').textContent = captions[shaderState.mode];
    });
  });

  $('#exportWallpaperBtn')?.addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = `floris-ui-${state.themeId}-shader.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('✓ Downloaded WebGL Wallpaper PNG');
  });

  syncShaderColors();

  function render(now) {
    shaderState.mx += (shaderState.tmx - shaderState.mx) * 0.08;
    shaderState.my += (shaderState.tmy - shaderState.my) * 0.08;
    for (let i = 0; i < 3; i++) {
      shaderState.c1[i] += (shaderState.tc1[i] - shaderState.c1[i]) * 0.06;
      shaderState.c2[i] += (shaderState.tc2[i] - shaderState.c2[i]) * 0.06;
      shaderState.c3[i] += (shaderState.tc3[i] - shaderState.c3[i]) * 0.06;
      shaderState.c4[i] += (shaderState.tc4[i] - shaderState.c4[i]) * 0.06;
    }
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, now * 0.001);
    gl.uniform2f(uMouse, shaderState.mx, shaderState.my);
    gl.uniform1f(uMode, shaderState.mode);
    gl.uniform3fv(uC1, shaderState.c1);
    gl.uniform3fv(uC2, shaderState.c2);
    gl.uniform3fv(uC3, shaderState.c3);
    gl.uniform3fv(uC4, shaderState.c4);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
}

// --- Per-Interaction Prompt Modal Engine (6 Dedicated Prompts) ---------------

function buildInteractionPrompt(key) {
  const p = getCurrentPalette();
  const l = p.modes.light;
  const d = p.modes.dark;
  const s = p.swatches;
  const isZh = state.lang === 'zh';

  const specs = {
    'ripple-theme': {
      tag: 'VIEW TRANSITIONS API · THEME RIPPLE',
      title: isZh ? '全屏圆形水波纹换肤提示词' : 'Circular Ripple Theme Switch Prompt',
      body: isZh
        ? `# 全屏圆形水波纹换肤实现提示词（主题：${p.nameZh}）

请使用原生 View Transitions API 实现「从点击坐标扩散的圆形水波纹换肤」：
1. 点击切换按钮时读取 \`(e.clientX, e.clientY)\`，计算到视口四角的最大半径 \`maxRadius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))\`，写入 CSS 变量 \`--ripple-x / --ripple-y / --ripple-r\`。
2. 调用 \`document.startViewTransition(() => updateTheme())\`，并配置：
   - \`::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }\`
   - \`::view-transition-new(root)\` 执行 \`650ms cubic-bezier(0.22, 1, 0.36, 1)\` 的 \`clip-path: circle(0px at var(--ripple-x) var(--ripple-y)) -> circle(var(--ripple-r) ...)\`。
3. 配色令牌：Light (\`bg:${l.bg}, fg:${l.fg}, primary:${l.primary}, accent:${l.accent}\`) / Dark (\`bg:${d.bg}, fg:${d.fg}, primary:${d.primary}, accent:${d.accent}\`)，兼容 \`prefers-reduced-motion\` 自动降级。`
        : `# Circular Ripple Theme Switch Prompt (Theme: ${p.name})

Implement a pointer-origin circular View Transition ripple on theme/mode switch:
1. Capture \`(e.clientX, e.clientY)\` and compute \`maxRadius\` to the farthest viewport corner; set \`--ripple-x\`, \`--ripple-y\`, \`--ripple-r\` on \`:root\`.
2. Wrap DOM attribute updates in \`document.startViewTransition()\`, animating \`::view-transition-new(root)\` with \`clip-path: circle(0px -> var(--ripple-r))\` over \`650ms cubic-bezier(0.22, 1, 0.36, 1)\`.
3. Active tokens: Light (\`bg:${l.bg}, primary:${l.primary}, accent:${l.accent}\`) / Dark (\`bg:${d.bg}, primary:${d.primary}, accent:${d.accent}\`).`,
    },
    'card-stack': {
      tag: 'DRAGGABLE 3D CARD STACK · SPRING PHYSICS',
      title: isZh ? '可拖拽甩飞 3D 堆叠卡片组提示词' : 'Draggable 3D Card Stack Prompt',
      body: isZh
        ? `# 可拖拽甩飞 3D 堆叠卡片组实现提示词（主题：${p.nameZh}）

请实现一套支持鼠标/触摸拖拽甩飞与弹簧回弹的 3D 卡片堆叠组件：
1. 堆叠层次：4 张卡片绝对定位叠放，按深度 \`depth = 0..3\` 计算 \`scale = 1 - depth * 0.055\`、\`translateY = depth * 12px\`、交替微倾角 \`±2.5deg\`、\`opacity = 1 - depth * 0.16\`。
2. 拖拽手势：顶层卡片监听 \`pointerdown / pointermove / pointerup\` 并调用 \`setPointerCapture\`，拖拽时实时位移并附加 \`rotate(dx * 0.08deg)\`。
3. 甩飞阈值：松手时若 \`Math.abs(dx) > 75\`，沿方向飞出 \`±340px\` 并淡出，220ms 后将首卡移至队列末尾、其余卡片用 \`0.42s cubic-bezier(0.22, 1, 0.36, 1)\` 弹簧顶上；否则丝滑回弹。
4. 配色表面：卡片采用 \`linear-gradient(145deg, ${l.surface}, ${l.surfaceTint})\` + 顶部内高光描边，搭配主色 \`${l.primary}\` 与点睛色 \`${l.accent}\`。`
        : `# Draggable 3D Card Stack Prompt (Theme: ${p.name})

Build a touch-friendly draggable & flickable 3D card deck:
1. Stack depth: position 4 cards with \`scale = 1 - depth * 0.055\`, \`translateY = depth * 12px\`, alternating \`±2.5deg\` rotation, and \`opacity = 1 - depth * 0.16\`.
2. Drag physics: capture pointer on top card, apply live \`translate(dx, dy) rotate(dx * 0.08deg)\`.
3. Flick threshold: if \`|dx| > 75px\`, flick out to \`±340px\` and rotate deck with \`0.42s cubic-bezier(0.22, 1, 0.36, 1)\`; else spring back.
4. Surface palette: \`${l.surface}\` -> \`${l.surfaceTint}\`, border \`${l.border}\`, primary \`${l.primary}\`, accent \`${l.accent}\`.`,
    },
    'holo-tilt': {
      tag: '3D PERSPECTIVE TILT · SPECULAR GLARE',
      title: isZh ? '3D 立体分层镜面高光卡片提示词' : '3D Layered Specular Tilt Card Prompt',
      body: isZh
        ? `# 3D 分层镜面高光追踪卡片实现提示词（主题：${p.nameZh}）

请构建一张具备真实 Z 轴景深与镜面扫光追踪的高级展示卡片：
1. 外层容器设置 \`perspective: 1100px\`，卡片本体开启 \`transform-style: preserve-3d\`。
2. 监听 \`pointermove\` 计算归一化坐标 \`px, py ∈ [0,1]\`，实时应用 \`rotateX((py - 0.5) * -16deg) rotateY((px - 0.5) * 18deg)\`，离开时归零。
3. 内部元素通过 \`translateZ(24px / 32px / 42px)\` 形成多层级立体悬浮，并叠加一层随光标偏移 \`translate((px-0.5)*55%, (py-0.5)*55%)\` 的径向镜面高光层（由白光过渡到主题柔光 \`${l.accentSoft}\`）。
4. 配色方案：表面渐变 \`${l.surface} -> ${l.surfaceTint}\`，主按钮 \`${l.primary}\`（字色 \`${l.primaryFg}\`），点击按钮触发 16 颗主题色微粒子爆裂。`
        : `# 3D Specular Tilt Card Prompt (Theme: ${p.name})

Create a layered 3D perspective card with dynamic specular glare:
1. Set \`perspective: 1100px\` on stage and \`transform-style: preserve-3d\` on card.
2. Map pointermove \`(px, py)\` to \`rotateX(±8deg)\` and \`rotateY(±9deg)\`, and translate a radial glare overlay across the card surface.
3. Float internal layers at \`translateZ(24px / 32px / 42px)\` using theme tokens: surface \`${l.surface}\`, tint \`${l.surfaceTint}\`, glow \`${l.accentSoft}\`, primary \`${l.primary}\`.`,
    },
    'webgl-shader': {
      tag: 'WEBGL GLSL · SILK / LIQUID CHROME / METABALLS',
      title: isZh ? 'WebGL 流体光影与壁纸生成器提示词' : 'WebGL GLSL Shader Studio Prompt',
      body: isZh
        ? `# WebGL GLSL 交互式流体光影工作室提示词（主题：${p.nameZh}）

请用零依赖原生 WebGL1 + GLSL 片元着色器实现一个 60fps 交互式背景与壁纸生成器：
1. 传入当前主题 4 组平滑插值 RGB Uniforms：\`u_c1=${s[0].hex}\`, \`u_c2=${s[1].hex}\`, \`u_c3=${s[5].hex}\`, \`u_c4=${s[6].hex}\`，以及 \`u_time / u_res / u_mouse / u_mode\`。
2. 支持 3 种实时切换着色器模式：
   - Mode 0（Silk Fluid）：4 层 fBM 域扭曲流体丝绸，鼠标附近叠加高斯斥力波纹与高光丝绸质感；
   - Mode 1（Liquid Chrome）：迭代三角函数波纹扭曲 + 鼠标同心涟漪 + 镜面高光反射；
   - Mode 2（MetaBalls）：6 颗基于 \`r²/d²\` 势场融合的发光液态熔球，其中 1 颗实时吸附跟随鼠标。
3. 开启 \`preserveDrawingBuffer: true\`，支持一键 \`canvas.toDataURL('image/png')\` 导出高清壁纸。`
        : `# WebGL GLSL Shader Studio Prompt (Theme: ${p.name})

Build a zero-dependency WebGL1 fragment shader studio with 3 live modes and PNG export:
1. Pass smoothly interpolated theme colors \`${s[0].hex}\`, \`${s[1].hex}\`, \`${s[5].hex}\`, \`${s[6].hex}\` plus \`u_time\`, \`u_res\`, \`u_mouse\`, \`u_mode\`.
2. Mode 0: 4-octave fBM domain-warped silk fluid reacting to pointer; Mode 1: iterative Liquid Chrome specular waves; Mode 2: 6 glowing MetaBalls (\`r²/d²\` field) with one tracking cursor.
3. Enable \`preserveDrawingBuffer: true\` for 1-click PNG wallpaper export.`,
    },
    'mac-dock': {
      tag: 'MACOS PHYSICS MAGNIFICATION DOCK',
      title: isZh ? 'macOS 物理磁吸放大 Dock 栏提示词' : 'macOS Magnification Dock Prompt',
      body: isZh
        ? `# macOS 物理磁吸放大 Dock 栏实现提示词（主题：${p.nameZh}）

请实现一个单行横向可滚动、具备真实余弦距离插值放大物理的 Dock 栏：
1. 监听容器 \`pointermove\`，计算每个图标中心 X 坐标与 \`e.clientX\` 的距离 \`dist\`；在影响半径 \`140px\` 内令 \`factor = max(0, 1 - dist / 140)\`。
2. 按余弦曲线计算缩放与抬升：\`scale = 1 + cos((1 - factor) * π/2) * 0.52\`，\`translateY = factor * -14px\`，设置 \`transform-origin: bottom center\`。
3. 悬停上方弹出迷你 Tooltip，点击触发圆形波纹换肤与微粒子爆裂；底座使用 \`${l.surfaceAlt}\` 半透明磨砂质感 + \`${l.border}\` 细描边。`
        : `# macOS Physics Magnification Dock Prompt (Theme: ${p.name})

Create a single-row horizontally scrollable magnification dock:
1. On \`pointermove\`, compute horizontal distance \`dist\` from cursor to each tile center (radius \`140px\`).
2. Apply cosine-falloff scaling: \`scale = 1 + cos((1 - factor) * π/2) * 0.52\` and \`translateY(-14px * factor)\` with \`transform-origin: bottom center\`.
3. Style plinth with translucent \`${l.surfaceAlt}\` + \`${l.border}\`, dark mode \`${d.surfaceAlt}\`.`,
    },
    'liquid-glass-mobile': {
      tag: 'IOS 26 LIQUID GLASS · GOOEY METABALL TAB BAR',
      title: isZh ? 'iOS 液态玻璃 + 底部液态粘黏 Tab 栏提示词' : 'iOS Liquid Glass & Gooey Tab Bar Prompt',
      body: isZh
        ? `# iOS 26 液态玻璃 + 液态粘黏底部导航栏提示词（主题：${p.nameZh}）

请打造一套带真实光学折射与液态粘黏动效的移动端 UI（Light: \`bg:${l.bg}, primary:${l.primary}, accent:${l.accent}\` | Dark: \`bg:${d.bg}, primary:${d.primary}, accent:${d.accent}\`）：
1. **SVG Liquid Glass 光学折射**：定义 \`<filter id="liquid-refract">\`（\`feTurbulence\` + \`feGaussianBlur\` + \`feDisplacementMap scale="16"\`），配合 \`backdrop-filter: url(#liquid-refract) blur(12px) saturate(195%) brightness(1.06)\` 与顶底双层内高光 \`inset 0 1.5px 1px rgba(255,255,255,0.72)\`。
2. **动态景深壁纸**：在玻璃卡片背后放置随主题色缓慢流动的多层柔光渐变球，让液态折射与磨砂毛玻璃的通透层次清晰可见。
3. **底部液态粘黏（Gooey Metaball）Tab 栏**：
   - 使用 SVG \`<filter id="gooey">\`（\`feGaussianBlur stdDeviation="7"\` + \`feColorMatrix values="... 0 0 0 22 -9"\` + \`feComposite atop\`）；
   - 底层放置「主胶囊（\`0.52s cubic-bezier(0.34, 1.34, 0.64, 1)\`）」+「延迟拖尾液滴（\`0.72s cubic-bezier(0.22, 1, 0.36, 1)\`）」，切换 Tab 时中途短暂水平拉伸 \`scale(1.14, 0.84)\` 再回弹，形成真实液态拉丝粘连；文字图标放在独立高层保持锐利。
4. **原生交互细节**：顶部灵动岛弹簧展开通知、点击卡片弹出带高斯模糊遮罩的 iOS Bottom Sheet 抽屉、所有可点击热区 >= 44×44pt。`
        : `# iOS 26 Liquid Glass & Gooey Tab Bar Prompt (Theme: ${p.name})

Build a realistic mobile UI using Light (\`bg:${l.bg}, primary:${l.primary}, accent:${l.accent}\`) and Dark (\`bg:${d.bg}, primary:${d.primary}, accent:${d.accent}\`):
1. **Liquid Glass Refraction**: Combine SVG \`feTurbulence + feDisplacementMap(scale=16)\` with \`backdrop-filter: url(#liquid-refract) blur(12px) saturate(195%)\`, crisp specular top inner rim, and an animated mesh wallpaper behind glass layers.
2. **Gooey Metaball Bottom Tab Bar**: Apply SVG \`feGaussianBlur(7) + feColorMatrix(alpha 22 -9)\` to a background blob layer containing a fast spring main pill (\`0.52s\`) and a trailing viscous droplet (\`0.72s\`) that stretches mid-flight while icons stay razor-sharp above.
3. **Native Mobile Patterns**: Spring-expanding Dynamic Island alerts, frosted Bottom Sheet drawers, and >= 44×44pt touch targets.`,
    },
  };

  return specs[key] || specs['ripple-theme'];
}

let activeModalKey = null;

function openInteractionPromptModal(key) {
  activeModalKey = key;
  const spec = buildInteractionPrompt(key);
  $('#promptModalTag').textContent = spec.tag;
  $('#promptModalTitle').textContent = spec.title;
  $('#promptModalCode').textContent = spec.body;
  $('#promptModalBackdrop')?.classList.add('open');
  $('#promptModalBackdrop')?.setAttribute('aria-hidden', 'false');
}

function closeInteractionPromptModal() {
  activeModalKey = null;
  $('#promptModalBackdrop')?.classList.remove('open');
  $('#promptModalBackdrop')?.setAttribute('aria-hidden', 'true');
}

function initInteractionPromptButtons() {
  $$('[data-prompt-key]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openInteractionPromptModal(btn.dataset.promptKey);
    });
  });
  $('#promptModalClose')?.addEventListener('click', closeInteractionPromptModal);
  $('#promptModalDismiss')?.addEventListener('click', closeInteractionPromptModal);
  $('#promptModalBackdrop')?.addEventListener('click', (e) => {
    if (e.target === $('#promptModalBackdrop')) closeInteractionPromptModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeModalKey) closeInteractionPromptModal();
  });
  $('#promptModalCopy')?.addEventListener('click', (e) => {
    copyText($('#promptModalCode').textContent, 'Interaction Prompt');
    spawnParticleBurst(e);
  });
}

initWebGLShaderStudio();
initInteractionPromptButtons();
requestAnimationFrame(() => {
  updateTabIndicator();
  updateGooeyMobileTab(true);
});
window.addEventListener('resize', () => updateGooeyMobileTab(true));
