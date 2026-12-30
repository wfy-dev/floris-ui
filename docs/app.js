import { PALETTES } from './data/palettes.js';
import { getKitPromptSpec, initKitLibrary } from './kit-library.js?v=20261231h';
import { getAnimPromptSpec, initAnimationsLab } from './animations-lab.js?v=20261231h';
import { getMicroWidgetPromptSpec, initMicroWidgets } from './micro-widgets.js?v=20261231h';
import { getProShowcasePromptSpec, initProShowcases } from './pro-showcases.js?v=20261231h';

const I18N = {
  en: {
    navMotion: 'Motion Lab',
    navPlayground: 'Web & Mobile',
    navPrompts: 'AI Prompts',
    navExport: 'Tokens',
    heroBadge: 'Open-Source Web & Mobile Color System · 27 Themes × Liquid Glass & Motion',
    heroLine1: 'Color & motion crafted for',
    heroSub: '27 curated palettes engineered into WCAG-verified Light & Dark tokens, iOS Liquid Glass refraction, 60fps motion primitives, and copy-ready AI Prompts.',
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
    tabAiChat: 'AI Chat',
    tabSaas: 'Web SaaS',
    tabEcommerce: 'E-Commerce',
    tabPricing: 'Pricing',
    tabKanban: 'Kanban',
    tabFintech: 'Fintech',
    tabAuth: 'Auth & Profile',
    tabEditorial: 'Editorial',
    tabComponents: 'UI Kit',
    uiAiTitle: 'Conversational AI Copilot & Reasoning UI',
    uiEcomTitle: 'Editorial Boutique Storefront & Quick Bag',
    uiPricingTitle: 'Tiered Subscription Plans & Annual Savings',
    uiKanbanTitle: 'Agile Sprint Kanban Board',
    uiFintechTitle: 'Digital Banking, Virtual Card & Ledger',
    uiAuthTitle: 'Sign-In Flow & Creator Profile Card',
    masterHubLabel: 'UI CATEGORY HUB · SELECT TAB MOTION STYLE',
    catTrending: 'Top Flagship UIs',
    catMotion: 'Motion Lab',
    catMobile: 'Mobile App',
    catWebKit: 'Web Components',
    catWidgets: 'Micro-Widgets',
    catWorkspace: 'AI & Workspace',
    catCommerce: 'Commerce & Pay',
    catSystem: 'UI Kit & Tokens',
    catAll: 'View All',
    trendingTitle: 'World-class UI patterns synced to your active palette',
    trendingDesc: 'Hand-picked flagship interfaces inspired by Linear, Raycast, Apple VisionOS, Vercel Bento & Stripe — interactive out of the box with 1-click AI Prompts.',
    mobileGalleryTitle: '6 High-Demand Mobile App Templates (Tap & Interact Inside Each Phone)',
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
    mButtonsTitle: 'Magnetic & Liquid Buttons',
    mButtonsDesc: 'Hover and click to feel magnetic pull, specular shimmer, rotating beam border, and radial liquid fill.',
    kTextTitle: 'Scramble, Wave & Aurora Text',
    kTextHint: 'Hover or click text to trigger · Syncs with active palette',
    constellationTitle: 'Constellation Gravity Net',
    constellationHint: 'Move cursor to connect · Click for shockwave',
    controlsTitle: 'Elastic Switch & Hold Ring',
    glowGridTitle: 'Border-Glow Bento Grid',
    glowGridDesc: 'Glide across tiles — nearby borders illuminate simultaneously via shared cursor coordinates.',
    flipCardTitle: 'Double-Sided Palette Card',
    confettiTitle: 'Theme Confetti Cannon',
    curtainTitle: 'Light vs Dark Live Curtain',
  },
  zh: {
    navMotion: '炫酷动效',
    navPlayground: '移动与网页端',
    navPrompts: 'AI 提示词',
    navExport: '代码导出',
    heroBadge: '开源网页与移动端色彩系统 · 27 套主题 × 液态玻璃与 60fps 动效',
    heroLine1: '将高级配色与液态玻璃注入',
    heroSub: '27 套通过 WCAG 对比度校验的明暗双模式色彩体系，融合开源 SVG 液态玻璃折射、磨砂毛玻璃、可拖拽 3D 卡片与可直接喂给 Cursor / Antigravity / v0 的工程级 AI 提示词。',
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
    tabAiChat: 'AI 对话',
    tabSaas: 'Web 看板',
    tabEcommerce: '精品电商',
    tabPricing: '定价方案',
    tabKanban: '敏捷看板',
    tabFintech: '金融钱包',
    tabAuth: '登录与档案',
    tabEditorial: '杂志排版',
    tabComponents: '组件库',
    uiAiTitle: 'AI 助手对话与思考链工作台',
    uiEcomTitle: '高定生活方式电商与快捷购物袋',
    uiPricingTitle: 'SaaS 分层定价与年付切换卡片',
    uiKanbanTitle: 'Linear 风格敏捷协作任务看板',
    uiFintechTitle: '数字银行虚拟卡与收支账单',
    uiAuthTitle: '双态登录注册与创作者名片',
    masterHubLabel: '全站 UI 分类总控台 · 5 种高级 Tab 切换动效随心选',
    catTrending: '大厂顶流 UI',
    catMotion: '炫酷动效',
    catMobile: '移动端 App',
    catWebKit: '网页组件库',
    catWidgets: '百变小组件',
    catWorkspace: 'AI & 办公',
    catCommerce: '商业 & 金融',
    catSystem: '组件 & 令牌',
    catAll: '全部平铺',
    trendingTitle: '全网顶流大厂 UI 设计精选 · 实时同步当前配色',
    trendingDesc: '精选 Linear / Raycast ⌘K 命令面板、Apple VisionOS 空间玻璃、Vercel 非对称 Bento 与 Stripe 极速结账，全部可交互并附带一键复用提示词。',
    mobileGalleryTitle: '6 套高频可复用移动端 App 实机矩阵（每台手机内均可直接点击交互）',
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
    mButtonsTitle: '磁吸与液态流光按钮组',
    mButtonsDesc: '悬停与点击体验磁吸位移、镜面扫光、旋转流光边框与光标原点液态填充。',
    kTextTitle: '乱码解码 · 波浪 · 极光文字',
    kTextHint: '悬停或点击文字重播动效 · 实时同步当前主题',
    constellationTitle: '交互式星群引力连线',
    constellationHint: '移动鼠标建立星群连线 · 点击触发主题冲击波',
    controlsTitle: '弹簧形变开关 · 惯性滑块 · 长按蓄力',
    glowGridTitle: '近场边框发光 Bento 网格',
    glowGridDesc: '滑过卡片时，通过共享光标坐标让相邻卡片边框同步亮起主题光晕。',
    flipCardTitle: '3D 透视双面配色护照卡',
    confettiTitle: '物理重力主题礼花炮',
    curtainTitle: '明暗双模式实时对比卷帘',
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
  kineticMode: 'scramble',
  kineticRaf: null,
  masterCat: 'trending',
  masterTabStyle: 'spring-pill',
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
  if (typeof syncExtendedMotionWidgets === 'function') syncExtendedMotionWidgets();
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
  if (typeof updateMasterTabIndicator === 'function') {
    requestAnimationFrame(() => updateMasterTabIndicator(true));
  }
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
    { threshold: 0, rootMargin: '120px 0px' }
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
  const kitSpec = getKitPromptSpec(key, p, state.lang);
  if (kitSpec) return kitSpec;
  const animSpec = getAnimPromptSpec(key, p, state.lang);
  if (animSpec) return animSpec;
  const mwSpec = getMicroWidgetPromptSpec(key, p, state.lang);
  if (mwSpec) return mwSpec;
  const proSpec = getProShowcasePromptSpec(key, p, state.lang);
  if (proSpec) return proSpec;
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
    'magnetic-buttons': {
      tag: 'TACTILE CTA KIT · MAGNETIC / SHIMMER / BEAM / LIQUID',
      title: isZh ? '磁吸与液态流光按钮组提示词' : 'Magnetic & Liquid Morph Buttons Prompt',
      body: isZh
        ? `# 磁吸、流光边框与液态填充按钮组提示词（主题：${p.nameZh}）

请实现 4 种高质感 CTA 交互按钮组件（支持 React / Vue / 原生 HTML+CSS），严格使用以下配色令牌：
- Light: \`primary:${l.primary}\` (字色 \`${l.primaryFg}\`), \`accent:${l.accent}\`, \`surface:${l.surface}\`, \`border:${l.border}\`
- Dark: \`primary:${d.primary}\` (字色 \`${d.primaryFg}\`), \`accent:${d.accent}\`, \`surface:${d.surface}\`, \`border:${d.border}\`

1. **Magnetic Pull（磁吸按钮）**：监听 \`pointermove\` 计算光标相对按钮中心偏移 \`(dx, dy)\`，外层位移 \`translate(dx * 0.28, dy * 0.28)\`，内部文字 span 位移 \`translate(dx * 0.14, dy * 0.14)\` 形成双层视差；\`pointerleave\` 时用 \`0.28s cubic-bezier(0.22, 1, 0.36, 1)\` 弹性归位。
2. **Shimmer Sweep（镜面扫光）**：背景用 \`linear-gradient(135deg, accent, primary)\`，\`::after\` 叠加 \`110deg\` 半透明白光渐变带，循环平移动画 \`translateX(-110% -> 110%)\`。
3. **Border Beam（旋转流光描边）**：外层 \`padding: 2px; overflow: hidden\`，\`::before\` 使用 \`conic-gradient(transparent, accent, primary, transparent)\` 执行 \`3.2s linear infinite\` 360° 旋转，内层覆盖圆角 \`surface\` 面板。
4. **Liquid Fill（光标原点液态填充）**：\`pointerenter / pointermove\` 更新 \`--lx / --ly\` 为光标相对按钮像素坐标，悬停时绝对定位圆形色块从 \`0px\` 弹簧扩散至 \`280px\` 并反色文字。`
        : `# Magnetic, Shimmer, Border-Beam & Liquid-Fill Buttons Prompt (Theme: ${p.name})

Build 4 reusable tactile CTA button variants using Light (\`primary:${l.primary}, primaryFg:${l.primaryFg}, accent:${l.accent}, surface:${l.surface}\`) and Dark (\`primary:${d.primary}, accent:${d.accent}, surface:${d.surface}\`):
1. **Magnetic Pull**: On \`pointermove\`, offset button by \`(dx*0.28, dy*0.28)\` and inner label by \`(dx*0.14, dy*0.14)\` for parallax depth; spring back on leave (\`cubic-bezier(0.22, 1, 0.36, 1)\`).
2. **Shimmer Sweep**: Gradient button with an angled \`110deg\` specular highlight sweep animation across \`::after\`.
3. **Border Beam**: \`2px\` masked container with a rotating \`conic-gradient(transparent, accent, primary, transparent)\` pseudo-element behind a rounded \`surface\` face.
4. **Liquid Fill**: Track pointer entry \`(--lx, --ly)\` and expand a centered circular primary blob from \`0\` to \`280px\` on hover while inverting label color.`,
    },
    'kinetic-text': {
      tag: 'KINETIC TYPOGRAPHY · SCRAMBLE / WAVE / AURORA',
      title: isZh ? '黑客乱码解码 + 波浪 + 极光文字动效提示词' : 'Kinetic Scramble, Wave & Aurora Typography Prompt',
      body: isZh
        ? `# 动态排版三合一文字动效提示词（主题：${p.nameZh}）

请构建一个支持 3 种模式切换的复用型动态标题组件（配色：\`fg:${l.fg}\`, \`primary:${l.primary}\`, \`accent:${l.accent}\`, \`accentSoft:${l.accentSoft}\`）：
1. **Cipher Scramble（乱码解码）**：用 \`requestAnimationFrame\` 推进进度 \`frame += 0.45\`，索引小于 \`Math.floor(frame)\` 的字符固定为目标字符，其余随机替换为 \`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789✦◈❖\`，支持悬停/点击随时重播。
2. **Spring Wave（弹簧波浪字）**：将字符串拆分为独立 \`<span class="char" style="--ci: idx">\`，设置错峰正弦波浪动画 \`animation-delay: calc(var(--ci) * 55ms)\`，且单字 \`hover\` 时独立上浮 \`translateY(-10px) scale(1.18)\` 并变色为 \`accent\`。
3. **Aurora Glow（极光流光字）**：使用 \`linear-gradient(90deg, primary, accent, accentSoft, primary)\` + \`background-size: 240%\` + \`background-clip: text; color: transparent\` 循环流动。`
        : `# Kinetic Typography Trio Prompt (Theme: ${p.name})

Create a reusable animated headline component with 3 modes using \`primary:${l.primary}\`, \`accent:${l.accent}\`, \`accentSoft:${l.accentSoft}\`:
1. **Cipher Scramble**: Increment reveal index via \`requestAnimationFrame\`, locking resolved characters left-to-right while scrambling remaining glyphs from \`A-Z0-9✦◈❖\`.
2. **Spring Wave**: Split text into per-character inline-block spans with staggered \`animation-delay: calc(var(--ci) * 55ms)\` and interactive per-letter hover lift + accent tint.
3. **Aurora Glow**: Flowing \`240%\` multi-stop theme gradient clipped to text (\`background-clip: text\`).`,
    },
    'constellation-mesh': {
      tag: 'CANVAS 2D · CONSTELLATION GRAVITY NETWORK',
      title: isZh ? '交互式星群引力连线画布提示词' : 'Constellation Gravity Particle Network Prompt',
      body: isZh
        ? `# 交互式星群引力连线 Canvas 动效提示词（主题：${p.nameZh}）

请用零依赖原生 Canvas 2D 实现一个 60fps 主题色星群连线交互背景组件：
1. **粒子系统**：生成 34 颗微粒，颜色从当前主题色板 \`[${s.slice(0, 5).map((x) => x.hex).join(', ')}]\` 中循环取值，具备随机速度、微发光阴影与边界弹性反弹，并适配 \`devicePixelRatio\`。
2. **邻近连线 & 光标引力**：双重循环检测间距 \`d < 105px\` 的粒子并绘制半透明连线（透明度按 \`1 - d/105\` 衰减）；当光标在画布内时，绘制光标到 \`130px\` 内粒子的主题高亮连线，并施加柔和向心牵引力。
3. **点击冲击波（Shockwave）**：点击画布时在点击处生成扩散光环，同时对半径 \`160px\` 内的粒子施加径向脉冲斥力，随后通过速度阻尼 \`0.97\` 平滑恢复漫游。`
        : `# Interactive Constellation Particle Network Prompt (Theme: ${p.name})

Build a 60fps DPR-aware Canvas 2D particle network using palette swatches \`[${s.slice(0, 5).map((x) => x.hex).join(', ')}]\`:
1. Spawn ~34 gently drifting glowing particles with boundary bounce.
2. Draw alpha-faded lines between pairs within \`105px\` and brighter accent lines from pointer to particles within \`130px\` with gentle gravitational pull.
3. On pointer click, emit an expanding theme-tinted shockwave ring that radially impulses nearby particles, damping smoothly back to ambient speed.`,
    },
    'elastic-controls': {
      tag: 'MICRO-CONTROLS · ELASTIC SWITCH / VELOCITY SLIDER / HOLD RING',
      title: isZh ? '弹簧形变开关、惯性滑块与长按蓄力环提示词' : 'Elastic Switch, Velocity Slider & Hold Ring Prompt',
      body: isZh
        ? `# 高级微交互控件三件套提示词（主题：${p.nameZh}）

请实现 3 个高复用性的物理手感微交互表单控件（\`primary:${l.primary}\`, \`accent:${l.accent}\`, \`surface:${l.surface}\`, \`border:${l.border}\`）：
1. **Elastic Squish Switch（弹簧形变开关）**：开启态滑块位移使用超调弹簧曲线 \`cubic-bezier(0.34, 1.56, 0.64, 1)\`，并在 \`:active\` 按住时让圆形 thumb 水平拉伸（\`width: 24px -> 32px\`）模拟果冻挤压感。
2. **Velocity-Tilt Slider（惯性倾斜滑块）**：拖动 \`<input type="range">\` 时实时追踪 \`velocity = newVal - prevVal\`，将上方悬浮数值气泡同步定位到百分比位置，并动态注入 \`rotate(clamp(velocity * 2.2, -22, 22)deg)\`，停止拖动 120ms 后平滑回正 \`0deg\`。
3. **Hold-to-Confirm Ring（长按蓄力确认环）**：按钮内置 SVG 圆环（\`stroke-dasharray: 2πr\`），按住时用 \`requestAnimationFrame\` 在 \`800ms\` 内将 \`stroke-dashoffset\` 从满值归零；中途松手则回弹重置，蓄满后触发成功态与微粒子爆裂。`
        : `# Tactile Micro-Controls Trio Prompt (Theme: ${p.name})

Build 3 physics-driven UI controls using \`primary:${l.primary}\`, \`accent:${l.accent}\`, \`border:${l.border}\`:
1. **Elastic Squish Toggle**: Overshoot spring thumb (\`cubic-bezier(0.34, 1.56, 0.64, 1)\`) that horizontally squishes on \`:active\`.
2. **Velocity-Tilt Slider**: Floating value pill tracking thumb percentage and tilting dynamically by drag delta (\`±22deg\`), easing back to \`0deg\` when idle.
3. **Hold-to-Confirm Ring**: Circular SVG progress ring filling over \`800ms\` while pressed via \`requestAnimationFrame\`, resetting on early release and firing a success burst upon completion.`,
    },
    'spotlight-bento': {
      tag: 'PROXIMITY REVEAL · LINEAR / FLUENT BORDER GLOW',
      title: isZh ? 'Linear 级近场边框发光 Bento 网格提示词' : 'Proximity Border-Glow Bento Grid Prompt',
      body: isZh
        ? `# Linear / Fluent 级近场边框发光 Bento 网格提示词（主题：${p.nameZh}）

请实现一套支持「跨卡片边缘光晕溢出」的近场发光网格：
1. **双层卡片结构**：每张卡片外层设置 \`padding: 1.5px; border-radius: 14px\`，背景为 \`radial-gradient(220px circle at var(--gx) var(--gy), ${l.accent}, ${l.border} 62%)\`；内层容器圆角 \`12.5px\` 覆盖 \`${l.surface}\`（暗色 \`${d.surface}\`）并叠加一层柔和内部聚光灯 \`${l.accentSoft}\`。
2. **共享坐标场（核心技巧）**：在父网格容器监听单次 \`pointermove\`，遍历所有子卡片，分别计算 \`gx = e.clientX - tileRect.left\` 与 \`gy = e.clientY - tileRect.top\` 并写入各自 CSS 变量。这样即使光标停留在相邻卡片上，周围所有卡片的边框都会根据真实距离自然亮起！`
        : `# Proximity Border-Glow Bento Grid Prompt (Theme: ${p.name})

Implement a Linear / Fluent-style reveal grid where nearby borders illuminate simultaneously:
1. Give each tile a \`1.5px\` padding shell with \`background: radial-gradient(220px circle at var(--gx) var(--gy), ${l.accent}, ${l.border} 62%)\`, masking an inner \`${l.surface}\` panel (dark \`${d.surface}\`) with a subtle \`${l.accentSoft}\` inner glow.
2. Listen to \`pointermove\` on the grid parent and update \`--gx / --gy\` on every child relative to each child's own \`getBoundingClientRect()\`, creating seamless cross-tile edge illumination.`,
    },
    'flip-card-3d': {
      tag: '3D PERSPECTIVE FLIP · DOUBLE-SIDED GLASS PASSPORT',
      title: isZh ? '3D 透视双面翻转卡片提示词' : '3D Perspective Double-Sided Flip Card Prompt',
      body: isZh
        ? `# 3D 透视双面翻转卡片实现提示词（主题：${p.nameZh}）

请实现一张支持点击/键盘翻转、正反面均有 Z 轴立体景深的 3D 卡片组件：
1. 外层舞台设置 \`perspective: 1100px\`；旋转容器开启 \`transform-style: preserve-3d\` 与 \`transition: transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)\`，切换 \`.is-flipped\` 类执行 \`rotateY(180deg)\`。
2. 正反两面绝对定位重叠并设置 \`backface-visibility: hidden\`，背面预设 \`transform: rotateY(180deg)\`。
3. 正反面内部标题、徽章、色条分别设置 \`translateZ(18px ~ 28px)\` 增强翻转时的真实立体纵深感；使用当前主题 \`surface:${l.surface}\`、\`surfaceTint:${l.surfaceTint}\`、\`primary:${l.primary}\`。`
        : `# 3D Double-Sided Perspective Flip Card Prompt (Theme: ${p.name})

Build a keyboard- & click-accessible 3D flip card using \`surface:${l.surface}\`, \`surfaceTint:${l.surfaceTint}\`, \`primary:${l.primary}\`:
1. Set \`perspective: 1100px\` on stage, \`transform-style: preserve-3d\` on inner card, transitioning \`rotateY(180deg)\` over \`0.72s cubic-bezier(0.22, 1, 0.36, 1)\`.
2. Apply \`backface-visibility: hidden\` to both faces (back pre-rotated \`180deg\`) and float internal typography/badges at \`translateZ(18px–28px)\` for genuine 3D parallax during rotation.`,
    },
    'physics-confetti': {
      tag: 'PHYSICS CONFETTI · GRAVITY / DRAG / 3D TUMBLE',
      title: isZh ? '物理重力主题礼花炮动效提示词' : 'Physics Gravity Confetti Cannon Prompt',
      body: isZh
        ? `# 物理重力 3D 翻转礼花动效提示词（主题：${p.nameZh}）

请用原生 Canvas 2D 实现一个高性能物理礼花庆祝组件（适用于表单提交、支付成功、里程碑解锁）：
1. **主题色纸屑**：从当前配色色板 \`[${s.map((x) => x.hex).join(', ')}]\` 中随机取色，支持矩形纸片与圆形微粒混合。
2. **真实物理参数**：每片纸屑维护 \`vx, vy, gravity(0.24), drag(0.985), rotation, rotSpeed, tiltPhase\`，绘制时通过 \`scale(1, Math.cos(tiltPhase))\` 模拟真实 3D 空中翻转扁平感。
3. **3 种预设模式**：\`Burst\`（点击坐标 360° 爆发）、\`Fountain\`（底部中心向上喷泉抛物线）、\`Rain\`（顶部全宽轻盈飘落），支持零内存泄漏自动清理出界粒子。`
        : `# Physics Gravity Confetti Cannon Prompt (Theme: ${p.name})

Implement a lightweight Canvas 2D confetti engine using palette swatches \`[${s.map((x) => x.hex).join(', ')}]\`:
1. Simulate gravity (\`0.24\`), air drag (\`0.985\`), angular velocity, and 3D tumble (\`ctx.scale(1, Math.cos(tiltPhase))\`) per particle.
2. Support 3 trigger modes: radial \`Burst\` at click origin, bottom-center \`Fountain\` arc, and full-width top \`Rain\`, pruning off-screen particles cleanly.`,
    },
    'curtain-compare': {
      tag: 'SPLIT REVEAL · LIGHT VS DARK INTERACTIVE CURTAIN',
      title: isZh ? '左右拖拽对比卷帘（Light/Dark 对比）提示词' : 'Split-Screen Curtain Reveal Slider Prompt',
      body: isZh
        ? `# 左右拖拽对比卷帘组件提示词（主题：${p.nameZh}）

请实现一个流畅的 Before/After 左右拖拽卷帘对比组件（可用于明暗主题对比、滤镜前后对比、设计稿对比）：
1. **零重排裁剪结构**：底层绝对定位渲染 Dark 视图（\`bg:${d.bg}, surface:${d.surface}, primary:${d.primary}, fg:${d.fg}\`），顶层完全重叠渲染 Light 视图（\`bg:${l.bg}, surface:${l.surface}, primary:${l.primary}, fg:${l.fg}\`），通过动态更新顶层 \`clip-path: inset(0 calc(100% - var(--pos)) 0 0)\` 实现 60fps 零布局重排裁剪。
2. **指针捕获拖拽**：监听舞台 \`pointerdown / pointermove\` 并调用 \`setPointerCapture\`，将横坐标归一化为 \`pct ∈ [5%, 95%]\`，同步更新分割线 \`left: pct%\` 与顶层 \`clip-path\`，同时兼容移动端触控（\`touch-action: none\`）。`
        : `# Split-Screen Curtain Reveal Slider Prompt (Theme: ${p.name})

Build a 60fps zero-reflow Before/After split comparison slider comparing Light (\`bg:${l.bg}, surface:${l.surface}, primary:${l.primary}\`) vs Dark (\`bg:${d.bg}, surface:${d.surface}, primary:${d.primary}\`):
1. Stack both layers absolutely; clip the top layer via \`clip-path: inset(0 calc(100% - pct) 0 0)\` so neither layer reflows during drag.
2. Capture pointer events with \`touch-action: none\`, clamping handle position to \`5%–95%\` and syncing divider \`left\` and top \`clip-path\`.`,
    },
    'ui-ai-chat': {
      tag: 'UI TEMPLATE · AI COPILOT & REASONING WORKSPACE',
      title: isZh ? 'AI 对话工作台 UI 提示词' : 'AI Chat & Reasoning Workspace UI Prompt',
      body: isZh
        ? `# AI 对话工作台 UI 设计提示词（主题：${p.nameZh}）

请构建一套现代 AI 助手工作台界面（类似 ChatGPT / Claude / Cursor）：
- Light 令牌：\`bg:${l.bg}\`, \`surface:${l.surface}\`, \`surfaceAlt:${l.surfaceAlt}\`, \`surfaceTint:${l.surfaceTint}\`, \`primary:${l.primary}\` (字色 \`${l.primaryFg}\`), \`border:${l.border}\`
- Dark 令牌：\`bg:${d.bg}\`, \`surface:${d.surface}\`, \`surfaceAlt:${d.surfaceAlt}\`, \`primary:${d.primary}\` (字色 \`${d.primaryFg}\`), \`border:${d.border}\`

布局与交互要求：
1. 左侧 230px 会话历史侧栏（新建对话按钮 + 激活态边框高亮 + 底部在线状态指示灯）；
2. 右侧对话流：用户气泡使用 \`primary\` 填充，AI 回复气泡内置可折叠 \`<details>\` 思考过程卡片（\`surfaceTint\` 底色 + 等宽字体标题）；
3. 底部提供快捷提示词胶囊（点击自动填入并发送）与圆角输入框，支持回车发送并平滑滚至最新消息。`
        : `# AI Chat & Reasoning Workspace UI Prompt (Theme: ${p.name})

Build a modern AI Copilot workspace using Light (\`bg:${l.bg}, surface:${l.surface}, primary:${l.primary}, border:${l.border}\`) and Dark (\`bg:${d.bg}, surface:${d.surface}, primary:${d.primary}\`):
1. Left 230px thread sidebar with New Thread CTA, active highlight border, and online status indicator.
2. Conversation feed with primary user bubbles and assistant cards containing collapsible reasoning \`<details>\` blocks tinted with \`surfaceTint\`.
3. Bottom quick-prompt chips and keyboard-friendly composer bar.`,
    },
    'ui-ecommerce': {
      tag: 'UI TEMPLATE · EDITORIAL BOUTIQUE E-COMMERCE',
      title: isZh ? '精品生活方式电商 UI 提示词' : 'Editorial Boutique E-Commerce UI Prompt',
      body: isZh
        ? `# 精品生活方式电商界面 UI 提示词（主题：${p.nameZh}）

请设计一套克制高级的 3 列精品电商商品卡片与购物袋交互：
- 色彩令牌：画布 \`${l.bg}\`、卡片 \`${l.surface}\`、主按钮 \`${l.primary}\`、点睛 \`${l.accent}\`、柔和渐变底 \`${l.surfaceTint} / ${l.secondary}\`（暗色 \`${d.bg} / ${d.surface}\`）。
- 卡片结构：顶部 145px 艺术渐变展台 + 左上角状态徽章 + 右上角圆形毛玻璃收藏心形按钮；中部品类等宽小标 + 价格 + 衬线商品名；底部规格/尺码切换胶囊 + 全宽加入购物袋按钮（点击更新右上角购物袋角标并弹粒子反馈）。`
        : `# Editorial Boutique E-Commerce UI Prompt (Theme: ${p.name})

Design a 3-column luxury storefront using \`bg:${l.bg}\`, \`surface:${l.surface}\`, \`primary:${l.primary}\`, \`accent:${l.accent}\` (Dark: \`${d.bg}/${d.surface}\`):
- Elevated product cards with artful gradient header, status badge, frosted wishlist toggle, serif title, interactive size/variant chips, and live bag counter feedback.`,
    },
    'ui-pricing': {
      tag: 'UI TEMPLATE · SAAS TIERED PRICING MATRIX',
      title: isZh ? 'SaaS 分层定价表 UI 提示词' : 'SaaS Tiered Pricing Matrix UI Prompt',
      body: isZh
        ? `# SaaS 分层定价与年付切换 UI 提示词（主题：${p.nameZh}）

请构建一套高转化率的三栏 SaaS 定价方案矩阵：
- 顶部提供「月付 / 年付 -20%」切换胶囊，切换时 3 张卡片的价格数字（等宽数字 \`tabular-nums\`）即时平滑更新；
- 中间推荐方案（Most Popular）采用 \`primary:${l.primary}\` 1px 外描边 + \`surface -> surfaceTint\` 柔光渐变底 + 镜面扫光 CTA 按钮；左右基础版与企业版使用克制的 \`outline\` 按钮形成清晰视觉主次。`
        : `# SaaS Tiered Pricing Matrix UI Prompt (Theme: ${p.name})

Create a 3-column SaaS pricing grid with Monthly / Yearly (-20%) toggle using \`primary:${l.primary}\`, \`surface:${l.surface}\`, \`surfaceTint:${l.surfaceTint}\`:
- Highlight the recommended middle tier with a \`1px\` primary outline, subtle tinted gradient surface, tabular-nums pricing, and shimmer CTA.`,
    },
    'ui-kanban': {
      tag: 'UI TEMPLATE · LINEAR-STYLE AGILE KANBAN',
      title: isZh ? 'Linear 风格敏捷任务看板 UI 提示词' : 'Linear-Style Agile Kanban Board UI Prompt',
      body: isZh
        ? `# Linear 风格敏捷协作看板 UI 提示词（主题：${p.nameZh}）

请实现一套极简高密度的三列敏捷看板（Backlog / In Progress / Completed）：
- 列容器使用 \`surfaceAlt:${l.surfaceAlt}\`（暗色 \`${d.surfaceAlt}\`）圆角底板 + 顶部状态图标与实时计数胶囊；
- 任务卡片使用 \`surface:${l.surface}\` + 细描边 \`${l.border}\`，包含任务编号与优先级标签、标题、单行摘要；支持点击或拖拽流转至下一列并自动刷新各列计数。`
        : `# Linear-Style Agile Kanban Board UI Prompt (Theme: ${p.name})

Build a crisp 3-column Kanban workspace (Backlog / In Progress / Completed) with \`surfaceAlt:${l.surfaceAlt}\` columns, \`surface:${l.surface}\` task cards, priority badges, live column counters, and smooth stage transitions.`,
    },
    'ui-fintech': {
      tag: 'UI TEMPLATE · FINTECH CARD & DIGITAL WALLET',
      title: isZh ? '金融虚拟卡与数字钱包 UI 提示词' : 'Fintech Virtual Card & Wallet UI Prompt',
      body: isZh
        ? `# 金融虚拟卡与数字钱包 UI 提示词（主题：${p.nameZh}）

请构建一套现代数字银行与资产管理面板：
- 左侧采用 \`linear-gradient(135deg, ${l.primary}, ${l.accent})\` 打造的实体感虚拟黑卡（余额大号等宽字体、脱敏卡号与有效期），下方配「转账 / 收款 / 冻卡」三联快捷操作；
- 右侧账单面板展示带语义色收支流水（收入使用 \`success:${l.success}\`）与底部月度预算渐变进度条。`
        : `# Fintech Virtual Card & Wallet UI Prompt (Theme: ${p.name})

Build a digital banking panel pairing a gradient virtual card (\`${l.primary} -> ${l.accent}\`) with tabular-nums balance, quick transfer actions, semantic transaction ledger (\`success:${l.success}\`), and a monthly budget progress bar.`,
    },
    'ui-auth-profile': {
      tag: 'UI TEMPLATE · AUTH FLOW & CREATOR PROFILE',
      title: isZh ? '双态登录与创作者名片 UI 提示词' : 'Auth Flow & Creator Profile Card UI Prompt',
      body: isZh
        ? `# 双态登录与创作者个人名片 UI 提示词（主题：${p.nameZh}）

请实现一组左右分栏的身份认证与个人主页组件：
- 左侧登录/注册卡支持 Sign In 与 Create Account 原地切换、高对比聚焦环（\`ring:${l.ring}\`）、主按钮扫光提交及 GitHub/Google OAuth 快捷入口；
- 右侧创作者名片顶部使用三色主题渐变横幅、悬浮圆角头像、交互式 Follow 关注状态切换按钮、三栏数据统计条与技能标签组。`
        : `# Auth Flow & Creator Profile UI Prompt (Theme: ${p.name})

Build a paired authentication card (Sign In / Create Account toggle, \`--floris-ring\` focus states, OAuth buttons) alongside a creator profile card featuring a theme gradient banner, overlapping avatar, interactive Follow counter, and metric strip.`,
    },
    'master-tab-switcher': {
      tag: `MULTI-STYLE TAB BAR · ACTIVE: ${state.masterTabStyle.toUpperCase()}`,
      title: isZh ? `高级多风格 Tab 切换器提示词（当前：${state.masterTabStyle}）` : `Multi-Style Master Tab Switcher Prompt (${state.masterTabStyle})`,
      body: isZh
        ? `# 高级多风格 Tab 切换器实现提示词（当前风格：${state.masterTabStyle} · 主题：${p.nameZh}）

请构建一个支持 5 种大厂级切换动效的高级 Tab 导航栏（Light: \`bg:${l.bg}, surface:${l.surface}, primary:${l.primary}, primaryFg:${l.primaryFg}, accent:${l.accent}, border:${l.border}\` | Dark: \`bg:${d.bg}, surface:${d.surface}, primary:${d.primary}, accent:${d.accent}\`）：

1. **Spring Pill（Apple 弹簧胶囊）**：底层绝对定位滑块 \`.indicator\`，点击时动态同步 \`offsetLeft\` 与 \`offsetWidth\`，采用超调弹簧缓动 \`cubic-bezier(0.34, 1.38, 0.64, 1)\`（460ms）+ 主色柔和投影。
2. **Gooey Liquid（液态粘黏拉丝）**：在独立底层应用 SVG \`<filter id="gooey">\`（\`feGaussianBlur stdDeviation="7"\` + \`feColorMatrix alpha 22 -9\`），放置「快速主胶囊（0.48s）」与「慢速拖尾液滴（0.72s）」，切换瞬间产生真实液态拉丝粘连；文字层置顶保持锐利。
3. **Neon Beam Underline（Vercel / Linear 激光底线）**：底边 3px 渐变光条 \`linear-gradient(90deg, accent, primary)\` + 向上辉光 \`box-shadow: 0 -2px 14px 1px accent\`。
4. **Magnetic Dock（磁吸悬浮块）**：监听 \`pointermove\` 使悬停 Tab 产生 \`(dx * 0.14, dy * 0.14)\` 轻微磁吸位移，滑块采用主色到点睛色的渐变立体阴影。
5. **Beam Glow（极光流光描边）**：滑块采用 \`surface\` 面板 + \`1.5px accent\` 边框 + \`3px accentSoft\` 外发光光环。`
        : `# Multi-Style Master Tab Switcher Prompt (Active Style: ${state.masterTabStyle} · Theme: ${p.name})

Build a reusable animated Tab Bar supporting 5 switchable motion styles using \`primary:${l.primary}\`, \`accent:${l.accent}\`, \`surface:${l.surface}\`, \`border:${l.border}\`:
1. **Spring Pill**: Overshoot spring sliding indicator (\`cubic-bezier(0.34, 1.38, 0.64, 1)\`, synced to \`offsetLeft/offsetWidth\`).
2. **Gooey Liquid**: Dual-blob background layer with SVG \`feGaussianBlur(7) + feColorMatrix(22 -9)\` (fast 0.48s lead pill + 0.72s trailing droplet).
3. **Neon Underline**: 3px gradient laser bar (\`accent -> primary\`) with upward ambient glow.
4. **Magnetic Dock**: Pointer-tracked magnetic micro-translation on hover with elevated gradient pill.
5. **Beam Glow**: Elevated surface pill framed by \`1.5px accent\` border and soft outer halo.`,
    },
    'ui-command-k': {
      tag: 'FLAGSHIP UI · LINEAR / RAYCAST ⌘K COMMAND PALETTE',
      title: isZh ? 'Linear / Raycast ⌘K 全局命令面板提示词' : 'Linear / Raycast ⌘K Command Palette Prompt',
      body: isZh
        ? `# Linear / Raycast 风格 ⌘K 全局命令面板 UI 提示词（主题：${p.nameZh}）

请实现一套键盘优先的 ⌘K 全局命令面板组件（\`bg:${l.bg}, surface:${l.surface}, surfaceTint:${l.surfaceTint}, primary:${l.primary}, border:${l.border}\` | Dark: \`bg:${d.bg}, surface:${d.surface}, primary:${d.primary}\`）：
1. 顶部无边框实时模糊搜索框 + 左侧搜索图标 + 右侧等宽快捷键徽章 \`<kbd>⌘K</kbd>\`；
2. 中部可滚动命令列表，支持实时过滤、键盘 \`↑ / ↓\` 切换高亮项（\`surfaceTint\` 底色 + \`primary\` 文字）及 \`Enter\` 直接执行动作；
3. 底部状态栏显示键盘提示与当前匹配命令总数。`
        : `# Linear / Raycast ⌘K Command Palette UI Prompt (Theme: ${p.name})

Build a keyboard-first ⌘K command runner using \`bg:${l.bg}\`, \`surface:${l.surface}\`, \`surfaceTint:${l.surfaceTint}\`, \`primary:${l.primary}\`:
- Borderless fuzzy search input with \`<kbd>⌘K</kbd>\` badge, scrollable action list with live filtering and \`ArrowUp/Down/Enter\` keyboard support, and a compact mono footer status bar.`,
    },
    'ui-visionos': {
      tag: 'FLAGSHIP UI · APPLE VISIONOS SPATIAL GLASS',
      title: isZh ? 'Apple VisionOS 空间计算磨砂玻璃面板提示词' : 'Apple VisionOS Spatial Glass UI Prompt',
      body: isZh
        ? `# Apple VisionOS 空间计算玻璃控制台 UI 提示词（主题：${p.nameZh}）

请构建一套具备真实景深与光学边缘高光的空间计算玻璃面板：
1. 背景舞台使用当前主题渐变 \`linear-gradient(135deg, ${l.primary}, ${l.accent}, ${l.surfaceTint})\` 叠加柔焦漂浮光球；
2. 左侧悬浮胶囊 Ornament 垂直图标导航栏（\`rgba(255,255,255,0.22)\` + \`backdrop-filter: blur(18px) saturate(180%)\` + 1px 半透明白边）；
3. 主窗口开启顶部内高光 \`inset 0 1.5px 1px rgba(255,255,255,0.65)\`，并提供实时模糊度调节滑块动态更新 \`backdrop-filter: blur(var(--v-blur))\`，平衡美观与可读性。`
        : `# Apple VisionOS Spatial Glass UI Prompt (Theme: ${p.name})

Build a VisionOS-inspired floating glass window over a dynamic theme gradient (\`${l.primary} -> ${l.accent}\`):
- Left floating pill Ornament sidebar + translucent main window (\`backdrop-filter: blur(var(--v-blur)) saturate(180%)\`, crisp \`1px\` specular rim) + user-adjustable frosted intensity slider.`,
    },
    'ui-vercel-bento': {
      tag: 'FLAGSHIP UI · VERCEL / ACETERNITY ASYMMETRIC BENTO',
      title: isZh ? 'Vercel / Aceternity 非对称流光 Bento 网格提示词' : 'Vercel / Aceternity Asymmetric Bento Grid Prompt',
      body: isZh
        ? `# Vercel / Aceternity 非对称功能总览 Bento 网格提示词（主题：${p.nameZh}）

请构建一套 2 列非对称 SaaS Bento 卡片网格（\`bg:${l.bg}, surface:${l.surface}, primary:${l.primary}, accent:${l.accent}, border:${l.border}\`）：
1. 顶部跨 2 列主卡片内置「实时节点流光管道」：3 个圆角节点（核心节点用 \`primary\` 高亮）之间用 \`2px\` 轨道连接，内部运行循环平移的 \`linear-gradient(90deg, transparent, accent, transparent)\` 脉冲光束；
2. 下方 2 张紧凑数据卡用大号等宽数字 \`tabular-nums\` 展示核心性能指标（如延迟 \`12ms\`、WCAG \`AAA\`）。`
        : `# Vercel / Aceternity Asymmetric Bento Grid Prompt (Theme: ${p.name})

Build an asymmetric 2-column SaaS Bento showcase using \`primary:${l.primary}\`, \`accent:${l.accent}\`, \`surface:${l.surface}\`:
- Full-width top cell featuring an animated data-beam pipeline between glowing nodes, paired with two compact tabular-nums KPI metric cells below.`,
    },
    'ui-stripe-checkout': {
      tag: 'FLAGSHIP UI · STRIPE FRICTIONLESS EXPRESS CHECKOUT',
      title: isZh ? 'Stripe 极速结账与状态机按钮 UI 提示词' : 'Stripe Frictionless Express Checkout Prompt',
      body: isZh
        ? `# Stripe 风格单页极速结账 UI 提示词（主题：${p.nameZh}）

请实现一套低摩擦、即时反馈的单页结账组件（\`bg:${l.bg}, surface:${l.surface}, primary:${l.primary}, accent:${l.accent}, success:${l.success}\`）：
1. 顶部清晰展示商品标题、权益说明与等宽总额；
2. 中部双列 Express Pay 快捷支付按钮（高对比 Apple Pay + \`accent\` 色 Link 一键付）以及自动识别卡种的紧凑单行卡号/有效期/CVC 输入区；
3. 底部主支付按钮实现完整前端状态机：点击后进入「Processing...」微动画，700ms 后切换为「✓ Paid!」成功态并触发主题色微粒子庆祝。`
        : `# Stripe Frictionless Express Checkout UI Prompt (Theme: ${p.name})

Create a single-page express checkout card using \`primary:${l.primary}\`, \`accent:${l.accent}\`, \`success:${l.success}\`:
- Compact order summary with tabular-nums total, dual Express Pay buttons (Apple Pay & Link), inline card input, and a stateful pay CTA transitioning cleanly through Processing -> Paid with particle feedback.`,
    },
    'mobile-ai-app': {
      tag: 'MOBILE APP · AI VOICE ORB & CHAT ASSISTANT',
      title: isZh ? '移动端 AI 语音球与对话助手 App 提示词' : 'Mobile AI Voice Orb & Chat App Prompt',
      body: isZh
        ? `# 移动端 AI 语音球与对话助手 App 提示词（主题：${p.nameZh}）

请基于 SwiftUI / Flutter / React Native 实现一套原生手感的 AI 语音对话 App（Light: \`bg:${l.bg}, surface:${l.surface}, primary:${l.primary}, accent:${l.accent}\` | Dark: \`bg:${d.bg}, surface:${d.surface}, primary:${d.primary}\`）：
1. 顶部适配灵动岛安全区；中央放置带呼吸脉冲外环的 3D 渐变语音能量球，点击切换「聆听 / 思考 / 待机」状态；
2. 中部展示紧凑气泡对话流（用户气泡 \`primary\`，AI 气泡 \`surface\` + 细描边）；
3. 底部悬浮圆角语音/文字输入胶囊栏，热区 >= 44pt。`
        : `# Mobile AI Voice Orb & Chat App Prompt (Theme: ${p.name})

Build a native AI voice assistant screen (SwiftUI / Flutter / RN) using \`bg:${l.bg}\`, \`primary:${l.primary}\`, \`accent:${l.accent}\` (Dark: \`${d.bg}/${d.primary}\`):
- Animated pulsing voice orb toggling Listening/Thinking/Idle states, clean chat bubbles, and a floating safe-area composer bar.`,
    },
    'mobile-social-app': {
      tag: 'MOBILE APP · IMMERSIVE SOCIAL FEED & REELS',
      title: isZh ? '移动端沉浸式短视频与社交卡片流 App 提示词' : 'Mobile Immersive Social Feed & Reels App Prompt',
      body: isZh
        ? `# 移动端沉浸式社交卡片流 App 提示词（主题：${p.nameZh}）

请设计一套现代社交与短视频卡片流移动端界面（\`primary:${l.primary}, accent:${l.accent}, accentSoft:${l.accentSoft}, surface:${l.surface}\`）：
1. 顶部横向 Stories 头像列表，未读头像包裹主题色渐变圆环；
2. 主视觉采用大圆角沉浸卡片，左下角展示标签/标题/作者，右侧纵向悬浮毛玻璃操作列（点赞红心微缩放动画、评论、收藏）；
3. 底部悬浮胶囊导航栏，中央发布按钮使用 \`primary\` 突出。`
        : `# Mobile Immersive Social Feed & Reels App Prompt (Theme: ${p.name})

Build a mobile social reels screen using \`primary:${l.primary}\`, \`accent:${l.accent}\`, \`surface:${l.surface}\`:
- Top gradient-ringed story avatars, rounded full-bleed reel card with frosted right-edge action stack (animated heart/save), and floating bottom tab bar.`,
    },
    'mobile-shop-app': {
      tag: 'MOBILE APP · LUXURY STOREFRONT & COLOR PICKER',
      title: isZh ? '移动端高定电商选色加购 App 提示词' : 'Mobile Luxury Storefront & Quick Cart App Prompt',
      body: isZh
        ? `# 移动端高定电商详情与快捷加购 App 提示词（主题：${p.nameZh}）

请构建一套移动端商品详情与底部加购界面（\`bg:${l.bg}, surface:${l.surface}, primary:${l.primary}, accent:${l.accent}, secondary:${l.secondary}\`）：
1. 顶部大圆角商品展示舞台 + 评分徽章；
2. 中部提供实时外观配色圆点（点击平滑切换商品背景色）与衬线商品标题/等宽价格；
3. 底部固定安全区操作栏：左侧圆角数量步进器（− / +），右侧全宽 \`primary\` 实时总价加购按钮（带按压缩放阻尼与粒子反馈）。`
        : `# Mobile Luxury Storefront & Quick Cart App Prompt (Theme: ${p.name})

Build a mobile product detail screen using \`primary:${l.primary}\`, \`accent:${l.accent}\`, \`secondary:${l.secondary}\`:
- Rounded product showcase stage synced to live color swatches, serif title + tabular-nums price, and safe-area bottom bar with quantity stepper and live-total Add-to-Bag CTA.`,
    },
    'mobile-wallet-app': {
      tag: 'MOBILE APP · NFC STACKED CARD WALLET',
      title: isZh ? '移动端数字银行叠卡与 NFC 钱包 App 提示词' : 'Mobile Fintech Stacked Card Wallet App Prompt',
      body: isZh
        ? `# 移动端数字银行叠卡与 NFC 钱包 App 提示词（主题：${p.nameZh}）

请实现一套类 Apple Wallet 的移动端叠卡支付界面（\`primary:${l.primary}, accent:${l.accent}, bg:${l.bg}, surface:${l.surface}, success:${l.success}\`）：
1. 顶部立体双卡堆叠，点击卡片以弹簧曲线 \`cubic-bezier(0.22, 1, 0.36, 1)\` 前后切换主副卡；
2. 中部三联快捷操作按钮（转账 / 扫码 / 收款）；
3. 底部紧凑收支流水卡片，收入金额使用 \`success\` 语义色高亮。`
        : `# Mobile Fintech Stacked Card Wallet App Prompt (Theme: ${p.name})

Build an Apple-Wallet-style mobile screen using \`primary:${l.primary}\`, \`accent:${l.accent}\`, \`success:${l.success}\`:
- Spring-swappable stacked cards, 3-button quick transfer/scan/request bar, and semantic recent transactions list.`,
    },
    'mobile-health-app': {
      tag: 'MOBILE APP · FITNESS RINGS & WELLNESS',
      title: isZh ? '移动端三环运动打卡与健康 App 提示词' : 'Mobile Fitness Rings & Wellness App Prompt',
      body: isZh
        ? `# 移动端三环运动打卡与健康 App 提示词（主题：${p.nameZh}）

请构建一套类似 Apple Fitness 的移动端健康仪表盘（\`primary:${l.primary}, accent:${l.accent}, success:${l.success}, surface:${l.surface}\`）：
1. 中央三层同心圆角端点 SVG 进度环（Move / Exercise / Stand），进度更新使用 \`0.55s cubic-bezier(0.22, 1, 0.36, 1)\` 弹簧过渡；
2. 下方双格指标卡展示实时步数与心率（等宽数字）；
3. 底部主按钮支持一键打卡充能并同步推进圆环百分比。`
        : `# Mobile Fitness Rings & Wellness App Prompt (Theme: ${p.name})

Build a fitness tracking mobile view using \`primary:${l.primary}\`, \`accent:${l.accent}\`, \`success:${l.success}\`:
- Concentric rounded-cap SVG activity rings with spring \`stroke-dashoffset\` animation, 2-column step/BPM metrics, and interactive check-in boost button.`,
    },
    'mobile-focus-app': {
      tag: 'MOBILE APP · POMODORO TIMER & DAILY SCHEDULE',
      title: isZh ? '移动端极简日程与番茄钟 App 提示词' : 'Mobile Focus Pomodoro & Schedule App Prompt',
      body: isZh
        ? `# 移动端极简日程与番茄钟 App 提示词（主题：${p.nameZh}）

请打造一套低干扰、高专注的移动端日程与番茄钟界面（\`bg:${l.bg}, surface:${l.surface}, surfaceTint:${l.surfaceTint}, primary:${l.primary}, accent:${l.accent}\`）：
1. 顶部横向日期胶囊条（选中日采用 \`primary\` 高亮）；
2. 中央大号等宽倒计时卡片（支持开始/暂停切换）；
3. 底部极简待办清单，勾选任务时文字平滑变淡并加删除线。`
        : `# Mobile Focus Pomodoro & Schedule App Prompt (Theme: ${p.name})

Build a calm mobile focus timer screen using \`bg:${l.bg}\`, \`surfaceTint:${l.surfaceTint}\`, \`primary:${l.primary}\`, \`accent:${l.accent}\`:
- Horizontal day selector pills, centered tabular-nums Pomodoro timer with start/pause control, and tactile checkable task rows.`,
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
initExtendedMotionLab();
requestAnimationFrame(() => {
  updateTabIndicator();
  updateGooeyMobileTab(true);
});
window.addEventListener('resize', () => updateGooeyMobileTab(true));

// ============================================================================
// Extended Interactive Motion Lab Engine (Widgets 5–12)
// ============================================================================

function renderKineticText() {
  const display = $('#kineticDisplay');
  if (!display) return;
  const p = getCurrentPalette();
  const text = state.lang === 'zh' ? p.nameZh : p.name;

  if (state.kineticRaf) cancelAnimationFrame(state.kineticRaf);
  display.classList.toggle('is-aurora', state.kineticMode === 'aurora');

  if (state.kineticMode === 'scramble') {
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789✦◈❖';
    let progress = 0;
    const step = () => {
      progress += 0.45;
      const revealed = Math.floor(progress);
      let out = '';
      for (let i = 0; i < text.length; i++) {
        if (i < revealed || text[i] === ' ') {
          out += text[i];
        } else {
          out += glyphs[Math.floor(Math.random() * glyphs.length)];
        }
      }
      display.textContent = out;
      if (revealed < text.length) {
        state.kineticRaf = requestAnimationFrame(step);
      } else {
        display.textContent = text;
      }
    };
    state.kineticRaf = requestAnimationFrame(step);
  } else if (state.kineticMode === 'wave') {
    display.innerHTML = [...text]
      .map((ch, i) => `<span class="kinetic-char" style="--ci:${i}">${ch === ' ' ? '&nbsp;' : ch}</span>`)
      .join('');
  } else {
    display.textContent = text;
  }
}

function syncExtendedMotionWidgets() {
  const p = getCurrentPalette();
  const l = p.modes.light;
  const d = p.modes.dark;
  const isZh = state.lang === 'zh';

  // Sync Kinetic Text
  renderKineticText();

  // Sync 3D Flip Passport Card
  const flipTitle = $('#flipThemeTitle');
  if (flipTitle) {
    flipTitle.textContent = isZh ? p.nameZh : p.name;
    $('#flipThemeMood').textContent = isZh ? p.moodZh : p.mood;
    $('#flipSwatchBar').innerHTML = p.swatches
      .map((s) => `<span style="background:${s.hex}" title="${s.name} ${s.hex}"></span>`)
      .join('');
    $('#flipSpecGrid').innerHTML = `
      <div class="flip-spec-item"><span>LIGHT BODY</span><strong>${p.wcag.lightBody}:1 AAA</strong></div>
      <div class="flip-spec-item"><span>DARK BODY</span><strong>${p.wcag.darkBody}:1 AAA</strong></div>
      <div class="flip-spec-item"><span>PRIMARY</span><strong>${l.primary}</strong></div>
      <div class="flip-spec-item"><span>ACCENT</span><strong>${l.accent}</strong></div>
    `;
  }

  // Sync Light vs Dark Split Curtain
  const cDark = $('#curtainDark');
  const cLight = $('#curtainLight');
  if (cDark && cLight) {
    const title = isZh ? p.nameZh : p.name;
    $('#curtainDarkTitle').textContent = title;
    $('#curtainLightTitle').textContent = title;

    const applyMockStyle = (el, t) => {
      el.style.background = `radial-gradient(circle at 80% 15%, ${t.surfaceTint}, ${t.bg})`;
      el.style.color = t.fg;
      const tag = el.querySelector('.curtain-tag');
      if (tag) {
        tag.style.background = t.surfaceAlt;
        tag.style.color = t.fgMuted;
      }
      const card = el.querySelector('.curtain-mock-card');
      if (card) {
        card.style.background = t.surface;
        card.style.borderColor = t.border;
      }
      const btn = el.querySelector('.curtain-mock-btn');
      if (btn) {
        btn.style.background = t.primary;
        btn.style.color = t.primaryFg;
      }
      const pill = el.querySelector('.curtain-mock-pill');
      if (pill) {
        pill.style.background = t.secondary;
        pill.style.color = t.secondaryFg;
      }
    };
    applyMockStyle(cDark, d);
    applyMockStyle(cLight, l);
  }
}

function initExtendedMotionLab() {
  // 1. Magnetic & Liquid Fill Buttons (Widget 5)
  $$('.lab-btn-magnetic').forEach((btn) => {
    const inner = btn.querySelector('.lab-btn-inner');
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - r.left - r.width / 2;
      const dy = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${(dx * 0.26).toFixed(1)}px, ${(dy * 0.26).toFixed(1)}px)`;
      if (inner) inner.style.transform = `translate(${(dx * 0.14).toFixed(1)}px, ${(dy * 0.14).toFixed(1)}px)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
      if (inner) inner.style.transform = '';
    });
  });

  $$('.lab-btn-liquid').forEach((btn) => {
    const updateOrigin = (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--lx', `${(e.clientX - r.left).toFixed(1)}px`);
      btn.style.setProperty('--ly', `${(e.clientY - r.top).toFixed(1)}px`);
    };
    btn.addEventListener('pointerenter', updateOrigin);
    btn.addEventListener('pointermove', updateOrigin);
  });

  // 2. Kinetic Typography Lab (Widget 6)
  $$('#kineticModePills .widget-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      $$('#kineticModePills .widget-pill').forEach((b) => b.classList.remove('active'));
      pill.classList.add('active');
      state.kineticMode = pill.dataset.kmode;
      renderKineticText();
    });
  });
  $('#kineticReplayBtn')?.addEventListener('click', renderKineticText);
  $('#kineticStage')?.addEventListener('click', renderKineticText);
  $('#kineticStage')?.addEventListener('pointerenter', () => {
    if (state.kineticMode === 'scramble') renderKineticText();
  });

  // 3. Constellation Gravity Particle Network (Widget 7)
  const cCanvas = $('#constellationCanvas');
  if (cCanvas) {
    const ctx = cCanvas.getContext('2d');
    const nodes = [];
    const waves = [];
    let pointer = { x: -999, y: -999, active: false };
    let cw = 300;
    let ch = 215;

    const cParent = cCanvas.parentElement || cCanvas;
    const resizeC = () => {
      const r = cParent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(1, Math.round(r.width));
      ch = Math.max(1, Math.round(r.height));
      const nw = Math.floor(cw * dpr);
      const nh = Math.floor(ch * dpr);
      if (cCanvas.width !== nw || cCanvas.height !== nh) {
        cCanvas.width = nw;
        cCanvas.height = nh;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeC();
    new ResizeObserver(resizeC).observe(cParent);

    for (let i = 0; i < 34; i++) {
      nodes.push({
        x: Math.random() * cw,
        y: Math.random() * ch,
        vx: (Math.random() - 0.5) * 0.75,
        vy: (Math.random() - 0.5) * 0.75,
        r: 2.2 + Math.random() * 2.2,
        idx: i,
      });
    }

    cCanvas.addEventListener('pointermove', (e) => {
      const r = cCanvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top, active: true };
    });
    cCanvas.addEventListener('pointerleave', () => {
      pointer.active = false;
    });
    cCanvas.addEventListener('click', (e) => {
      const r = cCanvas.getBoundingClientRect();
      const cx = e.clientX - r.left;
      const cy = e.clientY - r.top;
      waves.push({ x: cx, y: cy, r: 4, alpha: 0.85 });
      nodes.forEach((n) => {
        const dx = n.x - cx;
        const dy = n.y - cy;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 160) {
          const force = (1 - dist / 160) * 5.2;
          n.vx += (dx / dist) * force;
          n.vy += (dy / dist) * force;
        }
      });
    });

    const tickConstellation = () => {
      const p = getCurrentPalette();
      const colors = p.swatches.map((s) => s.hex);
      const accentHex = p.modes[state.mode].accent;
      ctx.clearRect(0, 0, cw, ch);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 14 && dist < 130) {
            n.vx += (dx / dist) * 0.04;
            n.vy += (dy / dist) * 0.04;
          }
        }
        n.vx *= 0.985;
        n.vy *= 0.985;
        if (Math.hypot(n.vx, n.vy) < 0.25) {
          n.vx += (Math.random() - 0.5) * 0.08;
          n.vy += (Math.random() - 0.5) * 0.08;
        }
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 4 || n.x > cw - 4) { n.vx *= -1; n.x = Math.max(4, Math.min(cw - 4, n.x)); }
        if (n.y < 4 || n.y > ch - 4) { n.vy *= -1; n.y = Math.max(4, Math.min(ch - 4, n.y)); }
      }

      // Pair connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < 98) {
            ctx.strokeStyle = accentHex;
            ctx.globalAlpha = (1 - d / 98) * 0.32;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
        if (pointer.active) {
          const dm = Math.hypot(nodes[i].x - pointer.x, nodes[i].y - pointer.y);
          if (dm < 130) {
            ctx.strokeStyle = accentHex;
            ctx.globalAlpha = (1 - dm / 130) * 0.65;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Nodes
      nodes.forEach((n) => {
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = colors[n.idx % colors.length];
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Shockwaves
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.r += 4.5;
        w.alpha *= 0.92;
        ctx.globalAlpha = w.alpha;
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        ctx.stroke();
        if (w.alpha < 0.03) waves.splice(i, 1);
      }

      ctx.globalAlpha = 1;
      requestAnimationFrame(tickConstellation);
    };
    requestAnimationFrame(tickConstellation);
  }

  // 4. Elastic Switch, Velocity Slider & Hold-to-Confirm (Widget 8)
  const eSwitch = $('#elasticSwitch');
  eSwitch?.addEventListener('click', () => {
    const isOn = eSwitch.classList.toggle('is-on');
    eSwitch.setAttribute('aria-checked', String(isOn));
  });

  const vSlider = $('#velSlider');
  const vBubble = $('#velBubble');
  const vVal = $('#velSliderVal');
  if (vSlider && vBubble && vVal) {
    let lastVal = Number(vSlider.value);
    let tiltTimer = null;
    vSlider.addEventListener('input', () => {
      const val = Number(vSlider.value);
      const delta = val - lastVal;
      lastVal = val;
      const tilt = Math.max(-22, Math.min(22, delta * 2.4));
      vBubble.style.left = `${val}%`;
      vBubble.style.setProperty('--vel-tilt', `${tilt.toFixed(1)}deg`);
      vBubble.textContent = String(val);
      vVal.textContent = `${val}%`;
      clearTimeout(tiltTimer);
      tiltTimer = setTimeout(() => {
        vBubble.style.setProperty('--vel-tilt', '0deg');
      }, 120);
    });
  }

  const holdBtn = $('#holdConfirmBtn');
  const holdRing = $('#holdRingFg');
  const holdLabel = $('#holdBtnLabel');
  const holdStatus = $('#holdStatusText');
  if (holdBtn && holdRing) {
    const circumference = 2 * Math.PI * 19;
    let holdStart = 0;
    let holdRaf = null;
    let completed = false;

    const resetHold = () => {
      if (holdRaf) cancelAnimationFrame(holdRaf);
      holdRaf = null;
      if (!completed) {
        holdRing.style.strokeDashoffset = String(circumference);
        if (holdLabel) holdLabel.textContent = 'Hold';
      }
    };

    const startHold = (e) => {
      completed = false;
      holdStart = performance.now();
      const step = (now) => {
        const pct = Math.min(1, (now - holdStart) / 800);
        holdRing.style.strokeDashoffset = String(circumference * (1 - pct));
        if (pct < 1) {
          holdRaf = requestAnimationFrame(step);
        } else {
          completed = true;
          if (holdLabel) holdLabel.textContent = '✓';
          if (holdStatus) holdStatus.textContent = state.lang === 'zh' ? '✓ 已触发蓄力确认！' : '✓ Confirmed with hold physics!';
          spawnParticleBurst(e);
          setTimeout(() => {
            completed = false;
            holdRing.style.strokeDashoffset = String(circumference);
            if (holdLabel) holdLabel.textContent = 'Hold';
            if (holdStatus) holdStatus.textContent = state.lang === 'zh' ? '长按 0.8 秒触发蓄力确认' : 'Press & hold 0.8s to trigger';
          }, 1600);
        }
      };
      holdRaf = requestAnimationFrame(step);
    };

    holdBtn.addEventListener('pointerdown', startHold);
    holdBtn.addEventListener('pointerup', resetHold);
    holdBtn.addEventListener('pointerleave', resetHold);
    holdBtn.addEventListener('pointercancel', resetHold);
  }

  // 5. Proximity Border-Glow Bento Grid (Widget 9)
  const glowGrid = $('#glowBentoGrid');
  if (glowGrid) {
    const tiles = $$('.glow-tile', glowGrid);
    glowGrid.addEventListener('pointermove', (e) => {
      tiles.forEach((tile) => {
        const r = tile.getBoundingClientRect();
        tile.style.setProperty('--gx', `${(e.clientX - r.left).toFixed(1)}px`);
        tile.style.setProperty('--gy', `${(e.clientY - r.top).toFixed(1)}px`);
      });
    });
    glowGrid.addEventListener('pointerleave', () => {
      tiles.forEach((tile) => {
        tile.style.setProperty('--gx', '-240px');
        tile.style.setProperty('--gy', '-240px');
      });
    });
  }

  // 6. 3D Flip & Peek Passport Card (Widget 10)
  const flipStage = $('#flipStage');
  const toggleFlip = () => flipStage?.classList.toggle('is-flipped');
  flipStage?.addEventListener('click', toggleFlip);
  flipStage?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleFlip();
    }
  });
  $('#flipCardBtn')?.addEventListener('click', toggleFlip);

  // 7. Physics Gravity Confetti Cannon (Widget 11)
  const fCanvas = $('#confettiCanvas');
  if (fCanvas) {
    const ctx = fCanvas.getContext('2d');
    const pieces = [];
    let fw = 300;
    let fh = 215;
    let cMode = 'burst';

    const fParent = fCanvas.parentElement || fCanvas;
    const resizeF = () => {
      const r = fParent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      fw = Math.max(1, Math.round(r.width));
      fh = Math.max(1, Math.round(r.height));
      const nw = Math.floor(fw * dpr);
      const nh = Math.floor(fh * dpr);
      if (fCanvas.width !== nw || fCanvas.height !== nh) {
        fCanvas.width = nw;
        fCanvas.height = nh;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeF();
    new ResizeObserver(resizeF).observe(fParent);

    const emitConfetti = (ox, oy, mode = cMode) => {
      const colors = getCurrentPalette().swatches.map((s) => s.hex);
      const count = mode === 'rain' ? 32 : 42;
      for (let i = 0; i < count; i++) {
        let x = ox;
        let y = oy;
        let vx = 0;
        let vy = 0;
        if (mode === 'burst') {
          const ang = Math.random() * Math.PI * 2;
          const spd = 2.5 + Math.random() * 5.8;
          vx = Math.cos(ang) * spd;
          vy = Math.sin(ang) * spd - 2.2;
        } else if (mode === 'fountain') {
          x = fw * 0.5 + (Math.random() - 0.5) * 20;
          y = fh - 16;
          vx = (Math.random() - 0.5) * 5.5;
          vy = -(6.2 + Math.random() * 4.5);
        } else {
          x = Math.random() * fw;
          y = -8 - Math.random() * 30;
          vx = (Math.random() - 0.5) * 1.4;
          vy = 1.2 + Math.random() * 2.4;
        }
        pieces.push({
          x,
          y,
          vx,
          vy,
          w: 6 + Math.random() * 5,
          h: 4 + Math.random() * 4,
          color: colors[i % colors.length],
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.24,
          tilt: Math.random() * Math.PI,
          vTilt: 0.08 + Math.random() * 0.14,
          circle: Math.random() < 0.28,
        });
      }
    };

    fCanvas.addEventListener('click', (e) => {
      const r = fCanvas.getBoundingClientRect();
      emitConfetti(e.clientX - r.left, e.clientY - r.top, cMode);
    });

    $$('.confetti-controls .widget-pill').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        $$('.confetti-controls .widget-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        cMode = btn.dataset.cmode;
        emitConfetti(fw * 0.5, fh * 0.45, cMode);
      });
    });

    // Initial welcoming burst
    setTimeout(() => emitConfetti(fw * 0.5, fh * 0.45, 'fountain'), 400);

    const tickConfetti = () => {
      ctx.clearRect(0, 0, fw, fh);
      for (let i = pieces.length - 1; i >= 0; i--) {
        const pt = pieces[i];
        pt.vy += 0.18;
        pt.vx *= 0.985;
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.rot += pt.vRot;
        pt.tilt += pt.vTilt;

        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot);
        ctx.scale(1, Math.cos(pt.tilt));
        ctx.fillStyle = pt.color;
        if (pt.circle) {
          ctx.beginPath();
          ctx.arc(0, 0, pt.w * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-pt.w / 2, -pt.h / 2, pt.w, pt.h);
        }
        ctx.restore();

        if (pt.y > fh + 24 || pt.x < -30 || pt.x > fw + 30) {
          pieces.splice(i, 1);
        }
      }
      requestAnimationFrame(tickConfetti);
    };
    requestAnimationFrame(tickConfetti);
  }

  // 8. Light / Dark Split Curtain Reveal (Widget 12)
  const curtainStage = $('#curtainStage');
  const curtainLight = $('#curtainLight');
  const curtainDivider = $('#curtainDivider');
  if (curtainStage && curtainLight && curtainDivider) {
    let dragging = false;
    const setPos = (clientX) => {
      const r = curtainStage.getBoundingClientRect();
      const pct = Math.max(6, Math.min(94, ((clientX - r.left) / Math.max(r.width, 1)) * 100));
      curtainLight.style.clipPath = `inset(0 ${(100 - pct).toFixed(2)}% 0 0)`;
      curtainDivider.style.left = `${pct.toFixed(2)}%`;
    };
    curtainStage.addEventListener('pointerdown', (e) => {
      dragging = true;
      curtainStage.setPointerCapture(e.pointerId);
      setPos(e.clientX);
    });
    curtainStage.addEventListener('pointermove', (e) => {
      if (dragging) setPos(e.clientX);
    });
    curtainStage.addEventListener('pointerup', () => { dragging = false; });
    curtainStage.addEventListener('pointercancel', () => { dragging = false; });
  }

  syncExtendedMotionWidgets();
  initUiTemplatesInteractions();
  initMasterTabHub();
}

// ============================================================================
// Master Category Tab Hub (5 Selectable Motion Styles) & Flagship UI Engines
// ============================================================================

function updateMasterTabIndicator(instant = false) {
  const wrap = $('#masterTabs');
  const active = $('#masterTabs .master-tab.active');
  const ind = $('#masterIndicator');
  const blobMain = $('#masterBlobMain');
  const blobTrail = $('#masterBlobTrail');
  if (!wrap || !active) return;

  const x = active.offsetLeft;
  const w = active.offsetWidth;

  if (ind) {
    if (instant) ind.style.transition = 'none';
    ind.style.width = `${w}px`;
    ind.style.transform = `translateX(${x}px)`;
    if (instant) {
      ind.getBoundingClientRect();
      ind.style.transition = '';
    }
  }
  if (blobMain && blobTrail) {
    if (instant) {
      blobMain.style.transition = 'none';
      blobTrail.style.transition = 'none';
    }
    blobMain.style.width = `${w}px`;
    blobMain.style.transform = `translateX(${x}px)`;
    blobTrail.style.width = `${Math.max(36, w * 0.78)}px`;
    blobTrail.style.transform = `translateX(${x + w * 0.11}px)`;
    if (instant) {
      blobMain.getBoundingClientRect();
      blobMain.style.transition = '';
      blobTrail.style.transition = '';
    }
  }
}

function applyMasterCategory(cat) {
  state.masterCat = cat;
  $$('#masterTabs .master-tab').forEach((btn) => {
    const isAct = btn.dataset.cat === cat;
    btn.classList.toggle('active', isAct);
    btn.setAttribute('aria-selected', String(isAct));
  });
  updateMasterTabIndicator();

  const secTrending = $('#trending');
  const secWebKit = $('#webKitSection');
  const secWidgets = $('#widgetsSection');
  const secMotion = $('#motion');
  const secPlayground = $('#playground');
  const secPrompts = $('#prompts');
  const secPalette = $('#palette');
  const secExport = $('#export');

  const show = (el, visible) => {
    if (!el) return;
    el.classList.toggle('is-cat-hidden', !visible);
    if (visible) el.classList.add('is-inview');
  };

  const playgroundGroups = {
    mobile: ['mobile'],
    workspace: ['ai-chat', 'saas', 'kanban'],
    commerce: ['ecommerce', 'pricing', 'fintech'],
    system: ['auth-profile', 'editorial', 'components'],
    all: ['mobile', 'ai-chat', 'saas', 'ecommerce', 'pricing', 'kanban', 'fintech', 'auth-profile', 'editorial', 'components'],
  };

  show(secTrending, cat === 'trending' || cat === 'all');
  show(secWebKit, cat === 'web-kit' || cat === 'all');
  show(secWidgets, cat === 'widgets' || cat === 'all');
  show(secMotion, cat === 'motion' || cat === 'all');
  show(secPlayground, Boolean(playgroundGroups[cat]));
  show(secPrompts, cat === 'system' || cat === 'all');
  show(secPalette, cat === 'system' || cat === 'all');
  show(secExport, cat === 'system' || cat === 'all');

  if (playgroundGroups[cat]) {
    const allowed = playgroundGroups[cat];
    $$('#templateTabs .seg-tab').forEach((tab) => {
      tab.classList.toggle('is-cat-hidden', !allowed.includes(tab.dataset.tab));
    });
    const currentActive = $('#templateTabs .seg-tab.active');
    if (!currentActive || !allowed.includes(currentActive.dataset.tab)) {
      const firstAllowed = $(`#templateTabs .seg-tab[data-tab="${allowed[0]}"]`);
      firstAllowed?.click();
    } else {
      requestAnimationFrame(() => {
        updateTabIndicator();
        updateGooeyMobileTab(true);
      });
    }
  }
}

function initMasterTabHub() {
  const masterWrap = $('#masterTabs');

  // Switch between 5 Tab Motion Styles
  $$('#tabStylePills .tab-style-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#tabStylePills .tab-style-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.masterTabStyle = btn.dataset.tstyle;
      if (masterWrap) {
        masterWrap.className = `master-tabs style-${state.masterTabStyle}`;
      }
      requestAnimationFrame(() => updateMasterTabIndicator(false));
    });
  });

  // Switch Master Categories
  $$('#masterTabs .master-tab').forEach((tab) => {
    tab.addEventListener('click', () => applyMasterCategory(tab.dataset.cat));

    // Magnetic micro-pull when style === 'magnetic'
    tab.addEventListener('pointermove', (e) => {
      if (state.masterTabStyle !== 'magnetic') return;
      const r = tab.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.14;
      const dy = (e.clientY - r.top - r.height / 2) * 0.14;
      tab.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    tab.addEventListener('pointerleave', () => {
      tab.style.transform = '';
    });
  });

  window.addEventListener('resize', () => updateMasterTabIndicator(true));

  // --- Flagship UI 1: Linear / Raycast ⌘K Command Palette ---
  const cmdInput = $('#cmdkInput');
  const cmdItems = $$('#cmdkList .cmdk-item');
  const cmdStatus = $('#cmdkStatus');

  const runCmd = (item, e) => {
    const cmd = item.dataset.cmd || '';
    if (cmd === 'toggle-mode') {
      toggleMode(e);
    } else if (cmd.startsWith('theme:')) {
      setTheme(cmd.replace('theme:', ''), e);
    } else if (cmd.startsWith('goto:')) {
      applyMasterCategory(cmd.replace('goto:', ''));
    } else if (cmd === 'copy-css') {
      copyText(generateSnippet('css'), 'CSS Variables');
    }
    showToast(`⌘K Executed: ${item.textContent.trim().slice(0, 32)}`);
  };

  cmdItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      cmdItems.forEach((i) => i.classList.remove('active'));
      item.classList.add('active');
      runCmd(item, e);
    });
  });

  cmdInput?.addEventListener('input', () => {
    const q = cmdInput.value.trim().toLowerCase();
    let visible = 0;
    cmdItems.forEach((item) => {
      const match = !q || item.textContent.toLowerCase().includes(q) || (item.dataset.cmd || '').toLowerCase().includes(q);
      item.style.display = match ? '' : 'none';
      if (match) visible += 1;
    });
    if (cmdStatus) cmdStatus.textContent = `${visible} command${visible === 1 ? '' : 's'} matched`;
  });

  // --- Flagship UI 2: Apple VisionOS Spatial Glass ---
  const vBlur = $('#visionBlurSlider');
  const vWin = $('#visionWindow');
  const vVal = $('#visionOpacityVal');
  vBlur?.addEventListener('input', () => {
    const px = `${vBlur.value}px`;
    vWin?.style.setProperty('--v-blur', px);
    if (vVal) vVal.textContent = `Blur ${px}`;
  });

  const visionCopies = {
    spatial: ['Immersive Spatial Workspace', 'Multi-layer optical glass floating over a dynamic ambient light field with specular edge illumination.'],
    audio: ['Spatial Audio Environment', 'Adaptive head-tracked acoustic layers synchronized with your active Floris ambient palette.'],
    env: ['Dynamic Lighting & Depth', 'Slide the frosted glass control below to tune legibility against vivid gradient surfaces.'],
  };
  $$('#visionOrnament .vo-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#visionOrnament .vo-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const pair = visionCopies[btn.dataset.vtab] || visionCopies.spatial;
      if ($('#visionHeadline')) $('#visionHeadline').textContent = pair[0];
      if ($('#visionSubcopy')) $('#visionSubcopy').textContent = pair[1];
    });
  });

  // --- Flagship UI 4: Stripe Express Checkout State Machine ---
  const payBtn = $('#stripePayBtn');
  const triggerStripePay = (e) => {
    if (!payBtn || payBtn.dataset.busy === '1') return;
    payBtn.dataset.busy = '1';
    const orig = payBtn.textContent;
    payBtn.textContent = 'Processing Payment...';
    setTimeout(() => {
      payBtn.textContent = '✓ Paid $230.00 · Receipt Sent!';
      spawnParticleBurst(e);
      showToast('✓ Express Checkout Completed');
      setTimeout(() => {
        payBtn.textContent = orig;
        payBtn.dataset.busy = '0';
      }, 1800);
    }, 650);
  };
  payBtn?.addEventListener('click', triggerStripePay);
  $('#stripeApplePay')?.addEventListener('click', triggerStripePay);
  $('#stripeLinkPay')?.addEventListener('click', triggerStripePay);

  // Sync top navbar anchor clicks with Master Category Hub
  $$('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href') || '';
      if (href === '#motion') applyMasterCategory('motion');
      else if (href === '#playground') applyMasterCategory('mobile');
      else if (href === '#prompts' || href === '#export') applyMasterCategory('system');
    });
  });

  // Initialize default category cleanly
  initMobileGalleryPhones();
  initKitLibrary({
    showToast,
    spawnParticleBurst,
    openPromptModal: openInteractionPromptModal,
  });
  initAnimationsLab({
    getCurrentPalette,
    getMode: () => state.mode,
    openPromptModal: openInteractionPromptModal,
  });
  initMicroWidgets({
    showToast,
    spawnParticleBurst,
    openPromptModal: openInteractionPromptModal,
  });
  initProShowcases({
    getCurrentPalette,
    showToast,
    spawnParticleBurst,
    openPromptModal: openInteractionPromptModal,
  });
  applyMasterCategory('trending');
  requestAnimationFrame(() => updateMasterTabIndicator(true));
}

function initMobileGalleryPhones() {
  // Phone 2: AI Voice Orb
  const vOrb = $('#mpVoiceOrb');
  const vStatus = $('#mpVoiceStatus');
  const states = ['Listening · Tap Orb', 'Thinking · Synthesizing...', 'Ready · Tap to Speak'];
  let vIdx = 0;
  vOrb?.addEventListener('click', () => {
    vIdx = (vIdx + 1) % states.length;
    vOrb.classList.toggle('is-listening', vIdx === 0);
    if (vStatus) vStatus.textContent = states[vIdx];
  });

  // Phone 3: Social Like & Save
  let socialLiked = false;
  $('#mpSocialLike')?.addEventListener('click', (e) => {
    socialLiked = !socialLiked;
    e.currentTarget.classList.toggle('is-active', socialLiked);
    const cnt = $('#mpSocialLikeCnt');
    if (cnt) cnt.textContent = socialLiked ? '1.3k' : '1.2k';
  });
  $('#mpSocialSave')?.addEventListener('click', (e) => {
    e.currentTarget.classList.toggle('is-active');
  });

  // Phone 4: Mobile Shop Color & Qty
  let qty = 1;
  const updateShopTotal = () => {
    const total = qty * 128;
    if ($('#mpQtyVal')) $('#mpQtyVal').textContent = String(qty);
    if ($('#mpShopBuy')) $('#mpShopBuy').textContent = `加购 · $${total}`;
  };
  $('#mpQtyMinus')?.addEventListener('click', () => { qty = Math.max(1, qty - 1); updateShopTotal(); });
  $('#mpQtyPlus')?.addEventListener('click', () => { qty = Math.min(9, qty + 1); updateShopTotal(); });
  $('#mpShopBuy')?.addEventListener('click', () => showToast(`✓ 手机端已加购 ${qty} 件 ($${qty * 128})`));

  $$('#mpShopDots .mp-cdot').forEach((dot) => {
    dot.addEventListener('click', () => {
      $$('#mpShopDots .mp-cdot').forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
      const hero = $('#mpShopHero');
      if (!hero) return;
      const tint = dot.dataset.tint;
      hero.style.background = `linear-gradient(145deg, var(--floris-surface-tint), var(--floris-${tint}))`;
    });
  });

  // Phone 5: NFC Stacked Wallet
  $('#mpWalletStack')?.addEventListener('click', (e) => {
    const swapped = e.currentTarget.classList.toggle('is-swapped');
    if ($('#mpWalletBal')) $('#mpWalletBal').textContent = swapped ? '$48,920.50' : '$18,420.00';
  });

  // Phone 6: Fitness Rings Boost
  let movePct = 78;
  let steps = 8420;
  $('#mpCheckinBtn')?.addEventListener('click', () => {
    movePct = movePct >= 100 ? 60 : Math.min(100, movePct + 10);
    steps += 650;
    if ($('#mpMovePct')) $('#mpMovePct').textContent = `${movePct}%`;
    if ($('#mpStepsVal')) $('#mpStepsVal').textContent = steps.toLocaleString();
    const r1 = $('#mpRing1');
    if (r1) r1.style.strokeDashoffset = String(314 * (1 - movePct / 100));
  });

  // Phone 7: Focus Pomodoro Timer & Days
  $$('#mpDays button').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#mpDays button').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  let secs = 25 * 60;
  let timerId = null;
  const tDisp = $('#mpTimerDisplay');
  const tBtn = $('#mpTimerToggle');
  tBtn?.addEventListener('click', () => {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
      tBtn.textContent = '▶ Start Focus';
    } else {
      tBtn.textContent = '❚❚ Pause';
      timerId = setInterval(() => {
        secs = secs > 0 ? secs - 1 : 25 * 60;
        const m = String(Math.floor(secs / 60)).padStart(2, '0');
        const s = String(secs % 60).padStart(2, '0');
        if (tDisp) tDisp.textContent = `${m}:${s}`;
      }, 1000);
    }
  });
}

function initUiTemplatesInteractions() {
  // 1. AI Chat Workspace (Panel E)
  const aiForm = $('#aiChatForm');
  const aiInput = $('#aiChatInput');
  const aiMessages = $('#aiMessages');
  const sendAiMsg = (text) => {
    const clean = text.trim();
    if (!clean || !aiMessages) return;
    const p = getCurrentPalette();
    const userEl = document.createElement('div');
    userEl.className = 'ai-msg is-user';
    userEl.innerHTML = `<div class="ai-bubble"></div>`;
    userEl.querySelector('.ai-bubble').textContent = clean;
    aiMessages.appendChild(userEl);
    aiMessages.scrollTop = aiMessages.scrollHeight;

    setTimeout(() => {
      const botEl = document.createElement('div');
      botEl.className = 'ai-msg is-bot';
      botEl.innerHTML = `
        <div class="ai-avatar">✦</div>
        <div class="ai-bubble">
          <details class="ai-thought">
            <summary>Theme synced · ${p.name} (${state.mode})</summary>
            <p>Applied <code>${p.modes[state.mode].primary}</code> primary &amp; <code>${p.modes[state.mode].bg}</code> canvas with AAA contrast.</p>
          </details>
          <p>${state.lang === 'zh' ? `已按「${p.nameZh}」为你生成可直接复用的组件规范，点击右上角「✦ 复制此 UI 提示词」即可带走完整代码提示词！` : `Generated with active "${p.name}" tokens — click "✦ Copy Prompt" above to reuse this layout in your own project.`}</p>
        </div>
      `;
      aiMessages.appendChild(botEl);
      aiMessages.scrollTop = aiMessages.scrollHeight;
    }, 260);
  };

  aiForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!aiInput) return;
    sendAiMsg(aiInput.value);
    aiInput.value = '';
  });
  $$('#aiQuickChips [data-ai-prompt]').forEach((chip) => {
    chip.addEventListener('click', () => sendAiMsg(chip.dataset.aiPrompt));
  });
  $('#aiNewChatBtn')?.addEventListener('click', () => {
    if (aiMessages) aiMessages.innerHTML = '';
    sendAiMsg(state.lang === 'zh' ? '使用当前主题创建一个新的设计系统组件' : 'Start a fresh design system thread with active theme');
  });

  // 2. E-Commerce Interactions (Panel F)
  let bagCount = 1;
  const bagBadge = $('#ecomBagBadge');
  $$('.ecom-fav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const liked = btn.classList.toggle('is-liked');
      btn.textContent = liked ? '♥' : '♡';
    });
  });
  $$('.ecom-sizes').forEach((group) => {
    $$('.size-chip', group).forEach((chip) => {
      chip.addEventListener('click', () => {
        $$('.size-chip', group).forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
      });
    });
  });
  $$('.ecom-add-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      bagCount += 1;
      if (bagBadge) bagBadge.textContent = `🛍 Bag (${bagCount})`;
      showToast(state.lang === 'zh' ? `✓ 已加入购物袋（共 ${bagCount} 件）` : `✓ Added to Bag (${bagCount} items)`);
    });
  });

  // 3. Pricing Monthly / Yearly Toggle (Panel G)
  $$('#billingToggle .widget-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#billingToggle .widget-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const isYearly = btn.dataset.bill === 'yearly';
      $$('.price-amount strong[data-m]').forEach((el) => {
        el.textContent = `$${isYearly ? el.dataset.y : el.dataset.m}`;
      });
    });
  });

  // 4. Kanban Click-to-Advance (Panel H)
  const kanbanBoard = $('#kanbanBoard');
  if (kanbanBoard) {
    const updateCounts = () => {
      $$('.kanban-col', kanbanBoard).forEach((col) => {
        const cnt = col.querySelector('.kanban-count');
        const items = col.querySelectorAll('.kanban-card').length;
        if (cnt) cnt.textContent = String(items);
      });
    };
    kanbanBoard.addEventListener('click', (e) => {
      const card = e.target.closest('.kanban-card');
      if (!card) return;
      const cols = $$('.kanban-col', kanbanBoard);
      const curCol = card.closest('.kanban-col');
      const nextIdx = (cols.indexOf(curCol) + 1) % cols.length;
      cols[nextIdx].querySelector('.kanban-list')?.appendChild(card);
      updateCounts();
    });
  }

  // 5. Auth & Profile Interactions (Panel J)
  $$('#authModeSwitch .widget-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#authModeSwitch .widget-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const isSignup = btn.dataset.amode === 'signup';
      const heading = $('#authHeading');
      const submit = $('#authSubmitBtn');
      if (heading) heading.textContent = isSignup ? 'Create your workspace' : 'Welcome back';
      if (submit) submit.textContent = isSignup ? 'Create Account →' : 'Sign In →';
    });
  });

  let following = false;
  let followers = 4820;
  $('#profileFollowBtn')?.addEventListener('click', (e) => {
    following = !following;
    followers += following ? 1 : -1;
    e.currentTarget.textContent = following ? 'Following ✓' : 'Follow ＋';
    e.currentTarget.classList.toggle('btn-primary', !following);
    e.currentTarget.classList.toggle('btn-secondary', following);
    const fEl = $('#profileFollowers');
    if (fEl) fEl.textContent = followers.toLocaleString();
  });
}
