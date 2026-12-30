// ============================================================================
// Floris UI — Multi-Style Micro-Widgets Gallery (8 Groups · Uiverse Inspired)
// ============================================================================

export function getMicroWidgetPromptSpec(key, p, lang) {
  const l = p.modes.light;
  const d = p.modes.dark;
  const isZh = lang === 'zh';
  const tok = `Light(bg:${l.bg}, surface:${l.surface}, primary:${l.primary}, accent:${l.accent}, secondary:${l.secondary}, border:${l.border}) | Dark(bg:${d.bg}, surface:${d.surface}, primary:${d.primary}, accent:${d.accent})`;

  const map = {
    'mw-buttons': {
      tag: 'MICRO-WIDGETS · 6 BUTTON AESTHETICS',
      title: isZh ? '按钮 6 大流派对比样式提示词（3D / 粗野 / 粘土 / 毛玻璃 / 新拟态）' : '6 Button Aesthetic Styles Prompt',
      body: `# 按钮 6 大流派样式实现提示词（主题：${p.nameZh}）\n令牌：${tok}\n请提供以下 6 种风格按钮变体：\n1. 3D 机械按压（深色底部 5px box-shadow，active 下沉 4px）；\n2. Neo-Brutalism 新粗野（2.5px 纯黑框 + 4px 硬阴影，悬停回弹）；\n3. Claymorphism 粘土 3D（大圆角 + 内外双层柔和阴影）；\n4. Glassmorphism 毛玻璃（backdrop-filter: blur(12px) + 顶部白高光）；\n5. Neumorphism 新拟态（同色底正反双柔影）；\n6. Hover-Expand 悬停展开文字胶囊按钮。`,
    },
    'mw-toggles': {
      tag: 'MICRO-WIDGETS · 5 CREATIVE TOGGLE SWITCHES',
      title: isZh ? '开关 Toggle 5 种创意流派样式提示词' : '5 Creative Toggle Switch Styles Prompt',
      body: `# 创意开关 5 种流派实现提示词（主题：${p.nameZh}）\n令牌：${tok}\n请实现：日夜太阳/月亮 360° 旋转开关、新粗野硬阴影方形开关、赛博霓虹发光轨道开关、新拟态凹槽开关与弹簧果冻开关，所有位移使用 \`cubic-bezier(0.34, 1.45, 0.64, 1)\`。`,
    },
    'mw-loaders': {
      tag: 'MICRO-WIDGETS · 6 PURE-CSS LOADERS',
      title: isZh ? '6 款零依赖纯 CSS 创意加载器提示词' : '6 Pure-CSS Creative Loaders Prompt',
      body: `# 6 款纯 CSS 主题色加载器提示词（主题：${p.nameZh}）\n令牌：${tok}\n用纯 CSS @keyframes 实现 6 款加载动画：双色行星环 Orbit、4 柱音频均衡器 Equalizer、3 球弹簧依次弹跳 Dots、方圆旋转形变 Morph、雷达扩散脉冲 Radar 与流光渐变条 Bar。`,
    },
    'mw-checks': {
      tag: 'MICRO-WIDGETS · SVG CHECKBOXES & RADIO CARDS',
      title: isZh ? 'SVG 手绘对勾复选框与大块单选卡片提示词' : 'SVG Draw Checkboxes & Radio Cards Prompt',
      body: `# SVG 手绘复选框与单选卡片提示词（主题：${p.nameZh}）\n令牌：${tok}\n实现勾选时用 \`stroke-dasharray / stroke-dashoffset\` 平滑绘制对勾的自定义复选框，以及 3 列大块卡片式 Radio 选择器（选中态 \`primary\` 边框 + \`surfaceTint\` 填充）。`,
    },
    'mw-cards': {
      tag: 'MICRO-WIDGETS · 4 CARD DESIGN AESTHETICS',
      title: isZh ? '卡片 4 大视觉流派对比样式提示词' : '4 Card Visual Aesthetics Comparison Prompt',
      body: `# 卡片 4 大设计流派对照实现提示词（主题：${p.nameZh}）\n令牌：${tok}\n同一内容分别提供 Glassmorphism（毛玻璃）、Neo-Brutalism（粗黑硬投影）、Claymorphism（粘土 3D 蓬松感）与 Neumorphism（新拟态柔光浮雕）四套可直接切换的 CSS 类。`,
    },
    'mw-badges': {
      tag: 'MICRO-WIDGETS · LIVE PILLS, COUNTERS & AVATAR STACK',
      title: isZh ? '呼吸状态胶囊、点赞计数器与散开头像组提示词' : 'Live Status Pills, Counters & Avatar Stack Prompt',
      body: `# 状态胶囊与交互式头像组提示词（主题：${p.nameZh}）\n令牌：${tok}\n实现：带脉冲绿点的 Live 状态胶囊、悬停自动散开上浮的重叠头像组（margin-left: -10px -> 3px）以及点击 +1 弹跳点赞计数徽章。`,
    },
    'mw-os-widgets': {
      tag: 'MICRO-WIDGETS · OS HOME-SCREEN MINI WIDGETS',
      title: isZh ? 'OS 桌面风格迷你天气与实时时钟小组件提示词' : 'OS-Style Mini Weather & Live Clock Widgets Prompt',
      body: `# OS 桌面迷你小组件提示词（主题：${p.nameZh}）\n令牌：${tok}\n打造高信息密度的迷你天气卡（城市一键切换）与实时跳动等宽数字时钟卡，采用 \`surface -> surfaceTint\` 渐变底与 \`tabular-nums\` 防止数字抖动。`,
    },
    'mw-inputs': {
      tag: 'MICRO-WIDGETS · FLOATING LABEL & EXPANDABLE SEARCH',
      title: isZh ? '浮动标签输入框与自动展开搜索胶囊提示词' : 'Floating Label & Expandable Search Input Prompt',
      body: `# 创意输入框与展开搜索条提示词（主题：${p.nameZh}）\n令牌：${tok}\n实现：聚焦或有值时占位文字平滑上浮缩小的 Floating Label 输入框，以及聚焦时宽度从 \`68px\` 弹簧展开至 \`155px\` 的极简搜索胶囊。`,
    },
  };

  return map[key] || null;
}

export function initMicroWidgets({ showToast, spawnParticleBurst, openPromptModal }) {
  const mount = document.getElementById('microWidgetsMount');
  if (!mount) return;

  mount.innerHTML = `
    <div class="mw-grid">
      <!-- Group 1: Buttons x 6 Styles -->
      <div class="spotlight-card mw-group">
        <div class="stack-head">
          <div><span class="badge badge-primary">Buttons · 6 Styles</span><h3>按钮 6 大流派对比</h3></div>
          <button class="prompt-trigger-btn" data-mw-prompt="mw-buttons" type="button">✦ 提示词</button>
        </div>
        <div class="mw-showcase">
          <button class="mw-btn mw-btn-3d burst-btn" type="button">3D Push</button>
          <button class="mw-btn mw-btn-brutal burst-btn" type="button">BRUTAL!</button>
          <button class="mw-btn mw-btn-clay burst-btn" type="button">Clay 3D</button>
          <button class="mw-btn mw-btn-glass" type="button">Glass Pill</button>
          <button class="mw-btn mw-btn-neu" type="button">Soft Neu</button>
          <button class="mw-btn mw-btn-expand" type="button">✦<span>Hover Expand</span></button>
        </div>
      </div>

      <!-- Group 2: Toggles x 5 Styles -->
      <div class="spotlight-card mw-group">
        <div class="stack-head">
          <div><span class="badge badge-accent">Toggles · 5 Styles</span><h3>开关 5 种创意样式</h3></div>
          <button class="prompt-trigger-btn" data-mw-prompt="mw-toggles" type="button">✦ 提示词</button>
        </div>
        <div class="mw-showcase">
          <button class="mw-tgl-sun" id="mwTglSun" type="button" title="Day/Night Toggle"><span>☀</span></button>
          <button class="mw-tgl-brutal is-on" data-mw-tgl type="button" title="Neo-Brutalist Toggle"><span></span></button>
          <button class="mw-tgl-cyber is-on" data-mw-tgl type="button" title="Cyber Glow Toggle"><span></span></button>
          <button class="mw-tgl-neu is-on" data-mw-tgl type="button" title="Neumorphic Toggle"><span></span></button>
        </div>
      </div>

      <!-- Group 3: Loaders x 6 Pure CSS -->
      <div class="spotlight-card mw-group">
        <div class="stack-head">
          <div><span class="badge badge-soft">Loaders · 6 Pure CSS</span><h3>6 款纯 CSS 创意加载器</h3></div>
          <button class="prompt-trigger-btn" data-mw-prompt="mw-loaders" type="button">✦ 提示词</button>
        </div>
        <div class="mw-showcase">
          <div class="mw-loaders-grid">
            <div class="mw-loader-cell"><div class="ld-orbit"></div><small>Orbit</small></div>
            <div class="mw-loader-cell"><div class="ld-eq"><i></i><i></i><i></i><i></i></div><small>Equalizer</small></div>
            <div class="mw-loader-cell"><div class="ld-dots"><i></i><i></i><i></i></div><small>Elastic</small></div>
            <div class="mw-loader-cell"><div class="ld-morph"></div><small>Morph</small></div>
            <div class="mw-loader-cell"><div class="ld-radar"></div><small>Radar</small></div>
            <div class="mw-loader-cell"><div class="ld-bar"></div><small>Beam</small></div>
          </div>
        </div>
      </div>

      <!-- Group 4: SVG Checkboxes & Radio Cards -->
      <div class="spotlight-card mw-group">
        <div class="stack-head">
          <div><span class="badge badge-secondary">Checks &amp; Radios</span><h3>SVG 手绘勾与卡片单选</h3></div>
          <button class="prompt-trigger-btn" data-mw-prompt="mw-checks" type="button">✦ 提示词</button>
        </div>
        <div class="mw-showcase">
          <div class="mw-check-row">
            <button type="button" class="mw-svg-check is-checked" data-mw-chk>
              <span class="mw-svg-box"><svg width="12" height="12" viewBox="0 0 16 16"><path d="M3 8.5L6.5 12L13 4.5" /></svg></span>
              <span>SVG 手绘勾 A</span>
            </button>
            <button type="button" class="mw-svg-check" data-mw-chk>
              <span class="mw-svg-box"><svg width="12" height="12" viewBox="0 0 16 16"><path d="M3 8.5L6.5 12L13 4.5" /></svg></span>
              <span>点击勾选 B</span>
            </button>
          </div>
          <div class="mw-radio-cards" id="mwRadioCards">
            <button type="button" class="mw-rcard active"><strong>Minimal</strong><span>Clean 1px</span></button>
            <button type="button" class="mw-rcard"><strong>Glass</strong><span>Blur 16px</span></button>
            <button type="button" class="mw-rcard"><strong>Brutal</strong><span>Hard 4px</span></button>
          </div>
        </div>
      </div>

      <!-- Group 5: Cards x 4 Aesthetic Styles -->
      <div class="spotlight-card mw-group">
        <div class="stack-head">
          <div><span class="badge badge-primary">Cards · 4 Aesthetics</span><h3>卡片 4 大视觉流派对照</h3></div>
          <button class="prompt-trigger-btn" data-mw-prompt="mw-cards" type="button">✦ 提示词</button>
        </div>
        <div class="mw-showcase">
          <div class="mw-cards-4">
            <div class="mw-style-card sc-glass"><strong>Glassmorphism</strong><span>毛玻璃通透高光</span></div>
            <div class="mw-style-card sc-brutal"><strong>Neo-Brutalism</strong><span>粗黑边框硬投影</span></div>
            <div class="mw-style-card sc-clay"><strong>Claymorphism</strong><span>粘土 3D 软萌蓬松</span></div>
            <div class="mw-style-card sc-neu"><strong>Neumorphism</strong><span>新拟态柔光浮雕</span></div>
          </div>
        </div>
      </div>

      <!-- Group 6: Live Status Pills & Avatar Stack -->
      <div class="spotlight-card mw-group">
        <div class="stack-head">
          <div><span class="badge badge-accent">Pills &amp; Avatars</span><h3>呼吸徽章与散开头像组</h3></div>
          <button class="prompt-trigger-btn" data-mw-prompt="mw-badges" type="button">✦ 提示词</button>
        </div>
        <div class="mw-showcase">
          <span class="mw-live-pill"><i class="mw-pulse-dot"></i> Live · 99.98%</span>
          <button class="mw-live-pill" id="mwLikePill" type="button" style="cursor:pointer">♥ <strong id="mwLikeNum">128</strong></button>
          <div class="mw-avatar-stack" title="Hover to spread avatars">
            <span>LC</span><span>AK</span><span>WY</span><span>+9</span>
          </div>
        </div>
      </div>

      <!-- Group 7: OS-Style Mini Widgets -->
      <div class="spotlight-card mw-group">
        <div class="stack-head">
          <div><span class="badge badge-soft">OS Mini Widgets</span><h3>迷你天气与实时时钟卡</h3></div>
          <button class="prompt-trigger-btn" data-mw-prompt="mw-os-widgets" type="button">✦ 提示词</button>
        </div>
        <div class="mw-showcase">
          <div class="mw-os-grid">
            <button class="mw-os-card" id="mwWeatherCard" type="button" style="text-align:left;cursor:pointer">
              <span style="font-size:0.7rem;color:var(--floris-fg-muted)" id="mwCity">☀ 杭州 · 点击切换</span>
              <strong class="mw-os-big" id="mwTemp">22°C</strong>
              <span style="font-size:0.68rem;color:var(--floris-fg-muted)">晴朗微风 · AQI 28</span>
            </button>
            <div class="mw-os-card">
              <span style="font-size:0.7rem;color:var(--floris-fg-muted)">⏱ LIVE CLOCK</span>
              <strong class="mw-os-big" id="mwClock">--:--:--</strong>
              <span style="font-size:0.68rem;color:var(--floris-fg-muted)">Tabular-Nums 实时跳动</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Group 8: Creative Inputs -->
      <div class="spotlight-card mw-group">
        <div class="stack-head">
          <div><span class="badge badge-secondary">Inputs · Multi-Style</span><h3>浮动标签与自动展开搜索</h3></div>
          <button class="prompt-trigger-btn" data-mw-prompt="mw-inputs" type="button">✦ 提示词</button>
        </div>
        <div class="mw-showcase">
          <div class="mw-float-field">
            <input type="text" id="mwFloatIn" placeholder=" " />
            <label for="mwFloatIn">Floating Label · 点击输入</label>
          </div>
          <div class="mw-expand-search">
            <span>⌕</span>
            <input type="text" placeholder="Search..." />
          </div>
        </div>
      </div>
    </div>
  `;

  mount.querySelectorAll('[data-mw-prompt]').forEach((btn) => {
    btn.addEventListener('click', () => openPromptModal(btn.dataset.mwPrompt));
  });

  // Toggles
  const sun = mount.querySelector('#mwTglSun');
  sun?.addEventListener('click', () => {
    const on = sun.classList.toggle('is-on');
    sun.querySelector('span').textContent = on ? '☾' : '☀';
  });
  mount.querySelectorAll('[data-mw-tgl]').forEach((t) => {
    t.addEventListener('click', () => t.classList.toggle('is-on'));
  });

  // SVG Checkboxes & Radio Cards
  mount.querySelectorAll('[data-mw-chk]').forEach((c) => {
    c.addEventListener('click', () => c.classList.toggle('is-checked'));
  });
  mount.querySelectorAll('#mwRadioCards .mw-rcard').forEach((card) => {
    card.addEventListener('click', () => {
      mount.querySelectorAll('#mwRadioCards .mw-rcard').forEach((x) => x.classList.remove('active'));
      card.classList.add('active');
    });
  });

  // Like Counter Pill
  let likes = 128;
  mount.querySelector('#mwLikePill')?.addEventListener('click', (e) => {
    likes += 1;
    if (mount.querySelector('#mwLikeNum')) mount.querySelector('#mwLikeNum').textContent = String(likes);
    spawnParticleBurst(e);
  });

  // Weather City Cycle
  const cities = [
    ['☀ 杭州 · 点击切换', '22°C'],
    ['⛅ 上海 · 点击切换', '19°C'],
    ['🌙 东京 · 点击切换', '15°C'],
  ];
  let cIdx = 0;
  mount.querySelector('#mwWeatherCard')?.addEventListener('click', () => {
    cIdx = (cIdx + 1) % cities.length;
    if (mount.querySelector('#mwCity')) mount.querySelector('#mwCity').textContent = cities[cIdx][0];
    if (mount.querySelector('#mwTemp')) mount.querySelector('#mwTemp').textContent = cities[cIdx][1];
    showToast(`✓ 已切换天气小组件：${cities[cIdx][0].slice(2, 4)}`);
  });

  // Live Clock
  const clockEl = mount.querySelector('#mwClock');
  const tickClock = () => {
    if (!clockEl) return;
    const now = new Date();
    clockEl.textContent = now.toTimeString().slice(0, 8);
  };
  tickClock();
  setInterval(tickClock, 1000);
}
