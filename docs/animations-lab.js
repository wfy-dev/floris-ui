// ============================================================================
// Floris UI — Awwwards-Grade Web Animation Showcase (6 Flagship Effects)
// Modular ES engine rendered into #animLabMount inside #motion
// ============================================================================

export function getAnimPromptSpec(key, p, lang) {
  const l = p.modes.light;
  const d = p.modes.dark;
  const s = p.swatches;
  const isZh = lang === 'zh';
  const tok = `Light(bg:${l.bg}, surface:${l.surface}, primary:${l.primary}, accent:${l.accent}, accentSoft:${l.accentSoft}) | Dark(bg:${d.bg}, primary:${d.primary}, accent:${d.accent})`;

  const map = {
    'anim-perspective-grid': {
      tag: 'WEB ANIMATION · 3D PERSPECTIVE HORIZON GRID',
      title: isZh ? '3D 无限推进透视网格地平线动画提示词' : '3D Infinite Perspective Grid Horizon Prompt',
      body: isZh
        ? `# 3D 无限推进透视网格地平线动画提示词（主题：${p.nameZh}）\n令牌：${tok}\n请实现 Aceternity / Awwwards 风格的 3D 透视科技网格背景：\n1. 外层舞台设置 \`perspective: 420px; overflow: hidden\`；地板层用双重 \`linear-gradient\` 绘制 \`36px×36px\` 主题网格线，应用 \`transform: rotateX(68deg)\` + \`mask-image\` 上下雾化消隐；\n2. 通过 \`background-position: 0 0 -> 0 36px\`（2.2s linear infinite）实现无缝无限向前推进动画；\n3. 监听 \`pointermove\` 微调 \`translateX\` 实现 3D 视差，地平线处加一条 \`accent -> primary\` 发光光带。`
        : `# 3D Infinite Perspective Grid Horizon Prompt (Theme: ${p.name})\nTokens: ${tok}\nBuild an Awwwards-style receding 3D grid floor with \`perspective: 420px\`, \`rotateX(68deg)\`, looping \`background-position\` scroll, vertical gradient mask fade, glowing horizon line, and horizontal pointer parallax.`,
    },
    'anim-orbital-rings': {
      tag: 'WEB ANIMATION · 3D ORBITAL RINGS & COSMIC HUD',
      title: isZh ? '3D 星环轨道与发光数据节点动画提示词' : '3D Orbital Rings & Cosmic HUD Prompt',
      body: isZh
        ? `# 3D 星环轨道与发光节点动画提示词（主题：${p.nameZh}）\n令牌：${tok}\n请用纯 CSS 3D 实现三层同心旋转星环框架：\n1. 外层设置 \`perspective: 700px\`，3 条不同直径（122px/186px/248px）圆环采用 \`rotateX(58deg~64deg)\` + 不同周期（7s / 11s 反向 / 16s）的 \`rotateZ(0 -> 360deg)\`；\n2. 每条轨道顶部挂载带主题边框的发光数据节点徽章，中心放置径向渐变能量核心；\n3. 支持切换「常规 / 超频 Turbo」CSS 变量速率（\`--orb-spd-1/2/3\`）。`
        : `# 3D Orbital Rings & Cosmic HUD Prompt (Theme: ${p.name})\nTokens: ${tok}\nBuild 3 tilted concentric CSS 3D rings (\`rotateX(58-64deg)\`, alternating \`rotateZ\` speeds) orbiting a glowing theme core with satellite badge nodes and a live Turbo speed toggle.`,
    },
    'anim-ripple-grid': {
      tag: 'WEB ANIMATION · CANVAS INTERACTIVE RIPPLE DOT MATRIX',
      title: isZh ? '交互式二维正弦波纹点阵画布提示词' : 'Interactive Sine-Wave Ripple Dot Grid Prompt',
      body: isZh
        ? `# 交互式二维正弦波纹点阵画布提示词（主题：${p.nameZh}）\n色板：\`[${s.slice(0, 5).map((x) => x.hex).join(', ')}]\`\n请用 60fps Canvas 2D 实现响应式波纹点阵：\n1. 按固定间距渲染 18×9 点阵；鼠标经过时计算各点到光标距离 \`d\`，近场圆点按 \`exp(-d/55)\` 平滑膨胀并过渡到主题强调色；\n2. 点击任意位置发射扩散波纹对象 \`{x, y, radius, amp}\`，波峰附近的圆点按正弦函数 \`sin((d - r) * 0.14)\` 产生立体涟漪缩放与高亮，适合用于创意官网与交互画廊背景。`
        : `# Interactive Sine-Wave Ripple Dot Grid Prompt (Theme: ${p.name})\nSwatches: \`[${s.slice(0, 5).map((x) => x.hex).join(', ')}]\`\nBuild a 60fps Canvas 2D dot matrix where cursor proximity smoothly enlarges dots and clicks emit expanding sine-wave ripples across the entire grid.`,
    },
    'anim-magic-beams': {
      tag: 'WEB ANIMATION · MAGIC UI ANIMATED SVG BEAMS',
      title: isZh ? 'Magic UI 级多节点 SVG 流光束架构动画提示词' : 'Magic UI Animated SVG Beam Network Prompt',
      body: isZh
        ? `# Magic UI 级多节点 SVG 流光束动画提示词（主题：${p.nameZh}）\n令牌：${tok}\n请实现类似 Magic UI \`AnimatedBeam\` 的多节点数据流可视化：\n1. 左侧输入节点与右侧输出节点通过平滑三次贝塞尔曲线 \`<path d="M ... C ...">\` 汇聚至中央渐变核心枢纽；\n2. 每条曲线叠放两层：底层静态 \`--floris-border\` 细线 + 顶层 \`stroke-dasharray: 28 190\` 流光脉冲线（\`stroke-dashoffset: 218 -> 0\` 错峰循环），直观展示数据/设计令牌流转。`
        : `# Magic UI Animated SVG Beam Network Prompt (Theme: ${p.name})\nTokens: ${tok}\nConnect input and output nodes to a central hub using cubic Bezier SVG paths layered with staggered animated \`stroke-dasharray\` / \`stroke-dashoffset\` glowing beams.`,
    },
    'anim-aurora-blobs': {
      tag: 'WEB ANIMATION · INTERACTIVE AURORA MORPHING BLOBS',
      title: isZh ? 'Awwwards 极光有机呼吸流体背景提示词' : 'Interactive Aurora Morphing Blobs Prompt',
      body: isZh
        ? `# Awwwards 极光有机呼吸流体背景提示词（主题：${p.nameZh}）\n令牌：${tok}\n请打造多点有机变形极光背景：\n1. 放置 3 颗分别采用 \`primary / accent / accentSoft\` 的大号柔焦球体（\`filter: blur(28px); opacity: 0.72\`）；\n2. 使用 8 参数不规则 \`border-radius\` 关键帧实现 9s 错峰有机呼吸形变；\n3. 监听容器 \`pointermove\` 让 3 颗流体球按不同权重随光标轻柔视差漂移，上层叠加磨砂玻璃内容卡。`
        : `# Interactive Aurora Morphing Blobs Prompt (Theme: ${p.name})\nTokens: ${tok}\nLayer 3 blurred theme-tinted blobs (\`primary\`, \`accent\`, \`accentSoft\`) with staggered 8-value organic \`border-radius\` morphing keyframes and gentle pointer parallax behind a frosted glass hero card.`,
    },
    'anim-split-reveal': {
      tag: 'WEB ANIMATION · GSAP-STYLE SPLIT-MASK TEXT REVEAL',
      title: isZh ? 'GSAP 风格遮罩逐词揭幕排版动画提示词' : 'GSAP-Style Split-Mask Stagger Text Reveal Prompt',
      body: isZh
        ? `# GSAP 风格遮罩逐词揭幕排版动画提示词（主题：${p.nameZh}）\n令牌：${tok}\n请实现适合 Hero 大标题的高级逐词揭幕动效：\n1. 将标题拆分为独立 \`<span style="--wi: idx">\` 并包裹在 \`overflow: hidden\` 行遮罩内；\n2. 支持 3 种高级入场预设（错峰间隔 \`65ms\`，曲线 \`cubic-bezier(0.22, 1, 0.36, 1)\`）：\`Curtain Up\`（底部遮罩上滑）、\`3D Flip\`（\`rotateX(-75deg -> 0deg)\` 翻转）、\`Blur Expand\`（模糊聚焦+字距收敛）。`
        : `# GSAP-Style Split-Mask Stagger Text Reveal Prompt (Theme: ${p.name})\nTokens: ${tok}\nWrap split headline words inside \`overflow: hidden\` line masks with 65ms staggered spring reveals supporting 3 presets: Curtain Slide Up, 3D RotateX Flip, and Blur-Tracking Expand.`,
    },
  };

  return map[key] || null;
}

export function initAnimationsLab({ getCurrentPalette, getMode, openPromptModal }) {
  const mount = document.getElementById('animLabMount');
  if (!mount) return;

  mount.innerHTML = `
    <div class="anim-lab-divider">
      <div class="anim-lab-head">
        <div>
          <span class="section-kicker">AWWWARDS &amp; CREATIVE CODING · 6 FLAGSHIP WEB ANIMATIONS</span>
          <h3>网页动画制作精选 · 6 大顶流视觉动效（Aceternity / Magic UI / React Bits 灵感）</h3>
        </div>
        <span class="badge badge-accent">60fps · Zero-Dependency · 1-Click Prompt</span>
      </div>

      <div class="anim-grid">
        <!-- Anim 1: 3D Perspective Infinite Grid -->
        <div class="spotlight-card anim-card">
          <div class="stack-head">
            <div><span class="badge badge-primary">3D Horizon Grid</span><h3>3D 无限透视地平线</h3></div>
            <button class="prompt-trigger-btn" data-anim-prompt="anim-perspective-grid" type="button">✦ 提示词</button>
          </div>
          <div class="anim-stage pgrid-stage" id="pgridStage">
            <div class="pgrid-floor" id="pgridFloor"></div>
            <div class="pgrid-horizon-glow"></div>
            <div class="pgrid-hero-overlay">
              <strong>Infinite Horizon</strong>
              <span>Move pointer left/right for 3D parallax</span>
            </div>
          </div>
        </div>

        <!-- Anim 2: 3D Orbital Rings -->
        <div class="spotlight-card anim-card">
          <div class="stack-head">
            <div><span class="badge badge-accent">Cosmic 3D Orbit</span><h3>3D 星环轨道与节点</h3></div>
            <div class="card-head-actions">
              <button class="btn btn-outline btn-sm" id="orbitTurboBtn" type="button">⚡ Turbo</button>
              <button class="prompt-trigger-btn" data-anim-prompt="anim-orbital-rings" type="button">✦ 提示词</button>
            </div>
          </div>
          <div class="anim-stage orbital-stage" id="orbitalStage">
            <div class="orbit-ring orbit-3"><span class="orbit-node">WebGL</span></div>
            <div class="orbit-ring orbit-2"><span class="orbit-node">Tokens</span></div>
            <div class="orbit-ring orbit-1"><span class="orbit-node">AI</span></div>
            <div class="orbital-core">✦</div>
          </div>
        </div>

        <!-- Anim 3: Interactive Ripple Dot Grid -->
        <div class="spotlight-card anim-card">
          <div class="stack-head">
            <div><span class="badge badge-soft">Canvas Ripple Grid</span><h3>交互式二维波纹点阵</h3></div>
            <button class="prompt-trigger-btn" data-anim-prompt="anim-ripple-grid" type="button">✦ 提示词</button>
          </div>
          <div class="anim-stage ripple-dot-stage" id="rippleDotStage">
            <canvas id="rippleDotCanvas" class="mini-canvas"></canvas>
            <span class="canvas-floating-hint">滑动悬停膨胀 · 点击释放二维正弦波纹</span>
          </div>
        </div>

        <!-- Anim 4: Magic UI Animated SVG Beam Network -->
        <div class="spotlight-card anim-card">
          <div class="stack-head">
            <div><span class="badge badge-primary">Magic UI Beams</span><h3>多节点 SVG 流光束网络</h3></div>
            <button class="prompt-trigger-btn" data-anim-prompt="anim-magic-beams" type="button">✦ 提示词</button>
          </div>
          <div class="anim-stage beam-stage">
            <svg class="beam-svg" viewBox="0 0 400 230" preserveAspectRatio="none" aria-hidden="true">
              <path class="beam-path-bg" d="M 85 52 C 150 52, 150 115, 200 115" />
              <path class="beam-path-bg" d="M 85 115 L 200 115" />
              <path class="beam-path-bg" d="M 85 178 C 150 178, 150 115, 200 115" />
              <path class="beam-path-bg" d="M 200 115 C 250 115, 250 52, 315 52" />
              <path class="beam-path-bg" d="M 200 115 L 315 115" />
              <path class="beam-path-bg" d="M 200 115 C 250 115, 250 178, 315 178" />
              <path class="beam-path-glow" d="M 85 52 C 150 52, 150 115, 200 115" />
              <path class="beam-path-glow is-d2" d="M 85 115 L 200 115" />
              <path class="beam-path-glow is-d3" d="M 85 178 C 150 178, 150 115, 200 115" />
              <path class="beam-path-glow is-d2" d="M 200 115 C 250 115, 250 52, 315 52" />
              <path class="beam-path-glow" d="M 200 115 L 315 115" />
              <path class="beam-path-glow is-d3" d="M 200 115 C 250 115, 250 178, 315 178" />
            </svg>
            <div class="beam-col">
              <span class="beam-pill">Figma</span>
              <span class="beam-pill">Tokens</span>
              <span class="beam-pill">AI</span>
            </div>
            <div class="beam-hub">✦</div>
            <div class="beam-col is-right">
              <span class="beam-pill">Web</span>
              <span class="beam-pill">iOS</span>
              <span class="beam-pill">App</span>
            </div>
          </div>
        </div>

        <!-- Anim 5: Interactive Aurora Morphing Blobs -->
        <div class="spotlight-card anim-card">
          <div class="stack-head">
            <div><span class="badge badge-accent">Aurora Morphing</span><h3>极光有机呼吸流体</h3></div>
            <button class="prompt-trigger-btn" data-anim-prompt="anim-aurora-blobs" type="button">✦ 提示词</button>
          </div>
          <div class="anim-stage aurora-stage" id="auroraStage">
            <div class="aurora-blob ab-1"></div>
            <div class="aurora-blob ab-2"></div>
            <div class="aurora-blob ab-3"></div>
            <div class="aurora-glass-card">
              <strong>Breathing Aurora</strong>
              <span>Move cursor to shift organic color field</span>
            </div>
          </div>
        </div>

        <!-- Anim 6: GSAP-Style Split-Mask Stagger Text Reveal -->
        <div class="spotlight-card anim-card">
          <div class="stack-head">
            <div><span class="badge badge-soft">GSAP SplitText</span><h3>遮罩逐词揭幕舞台</h3></div>
            <div class="card-head-actions">
              <button class="btn btn-outline btn-sm" id="splitReplayBtn" type="button">↻ Replay</button>
              <button class="prompt-trigger-btn" data-anim-prompt="anim-split-reveal" type="button">✦ 提示词</button>
            </div>
          </div>
          <div class="widget-mode-pills" id="splitModePills">
            <button class="widget-pill active" data-rmode="curtain" type="button">Curtain Up</button>
            <button class="widget-pill" data-rmode="flip" type="button">3D Flip</button>
            <button class="widget-pill" data-rmode="blur" type="button">Blur Expand</button>
          </div>
          <div class="anim-stage reveal-stage" id="splitRevealStage" title="Click to replay">
            <div class="reveal-line-mask" id="splitRevealWords"></div>
            <span class="kinetic-hint">点击舞台或切换模式重播逐词弹簧揭幕</span>
          </div>
        </div>
      </div>
    </div>
  `;

  // Wire prompt buttons
  mount.querySelectorAll('[data-anim-prompt]').forEach((btn) => {
    btn.addEventListener('click', () => openPromptModal(btn.dataset.animPrompt));
  });

  // 1. Perspective Grid Parallax
  const pgStage = mount.querySelector('#pgridStage');
  const pgFloor = mount.querySelector('#pgridFloor');
  pgStage?.addEventListener('pointermove', (e) => {
    const r = pgStage.getBoundingClientRect();
    const nx = (e.clientX - r.left) / Math.max(r.width, 1) - 0.5;
    pgFloor?.style.setProperty('--pg-x', `${(-nx * 36).toFixed(1)}px`);
  });

  // 2. Orbital Rings Turbo Toggle
  const orbStage = mount.querySelector('#orbitalStage');
  mount.querySelector('#orbitTurboBtn')?.addEventListener('click', (e) => {
    const turbo = orbStage?.classList.toggle('is-turbo');
    e.currentTarget.textContent = turbo ? '⚡ Normal' : '⚡ Turbo';
  });

  // 3. Interactive Ripple Dot Grid Canvas (parent-observed to prevent ResizeObserver loops)
  const rStage = mount.querySelector('#rippleDotStage');
  const rCanvas = mount.querySelector('#rippleDotCanvas');
  if (rStage && rCanvas) {
    const ctx = rCanvas.getContext('2d');
    let rw = 300;
    let rh = 230;
    let mouse = { x: -999, y: -999 };
    const ripples = [];

    const resizeR = () => {
      const rect = rStage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      rw = Math.max(1, Math.round(rect.width));
      rh = Math.max(1, Math.round(rect.height));
      const nw = Math.floor(rw * dpr);
      const nh = Math.floor(rh * dpr);
      if (rCanvas.width !== nw || rCanvas.height !== nh) {
        rCanvas.width = nw;
        rCanvas.height = nh;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeR();
    new ResizeObserver(resizeR).observe(rStage);

    rStage.addEventListener('pointermove', (e) => {
      const rect = rStage.getBoundingClientRect();
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    });
    rStage.addEventListener('pointerleave', () => { mouse = { x: -999, y: -999 }; });
    rStage.addEventListener('click', (e) => {
      const rect = rStage.getBoundingClientRect();
      ripples.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, r: 0, life: 1 });
    });

    // Periodic gentle demo ripple
    ripples.push({ x: 180, y: 115, r: 0, life: 1 });

    const drawGrid = () => {
      const p = getCurrentPalette();
      const t = p.modes[getMode()];
      ctx.clearRect(0, 0, rw, rh);

      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].r += 4.2;
        ripples[i].life *= 0.965;
        if (ripples[i].life < 0.04) ripples.splice(i, 1);
      }

      const cols = 18;
      const rows = 9;
      const gx = rw / (cols + 1);
      const gy = rh / (rows + 1);

      for (let c = 1; c <= cols; c++) {
        for (let r = 1; r <= rows; r++) {
          const x = c * gx;
          const y = r * gy;
          const dm = Math.hypot(x - mouse.x, y - mouse.y);
          let boost = Math.exp(-dm / 55) * 4.5;

          for (const rp of ripples) {
            const dr = Math.hypot(x - rp.x, y - rp.y);
            const band = Math.exp(-Math.abs(dr - rp.r) / 28);
            boost += band * Math.cos((dr - rp.r) * 0.14) * 5.2 * rp.life;
          }

          const radius = Math.max(1.8, 2.2 + boost);
          ctx.fillStyle = boost > 1.2 ? t.accent : t.primary;
          ctx.globalAlpha = Math.min(1, 0.34 + boost * 0.16);
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(drawGrid);
    };
    requestAnimationFrame(drawGrid);
  }

  // 5. Aurora Blob Parallax
  const aStage = mount.querySelector('#auroraStage');
  if (aStage) {
    const blobs = [...aStage.querySelectorAll('.aurora-blob')];
    aStage.addEventListener('pointermove', (e) => {
      const r = aStage.getBoundingClientRect();
      const dx = (e.clientX - r.left) / Math.max(r.width, 1) - 0.5;
      const dy = (e.clientY - r.top) / Math.max(r.height, 1) - 0.5;
      blobs.forEach((b, i) => {
        const f = (i + 1) * 18;
        b.style.transform = `translate(${(dx * f).toFixed(1)}px, ${(dy * f).toFixed(1)}px)`;
      });
    });
  }

  // 6. Split-Mask Stagger Text Reveal
  const sStage = mount.querySelector('#splitRevealStage');
  const sWords = mount.querySelector('#splitRevealWords');
  let rMode = 'curtain';
  const playSplit = () => {
    if (!sWords || !sStage) return;
    sStage.classList.remove('mode-flip', 'mode-blur');
    if (rMode === 'flip') sStage.classList.add('mode-flip');
    if (rMode === 'blur') sStage.classList.add('mode-blur');
    const words = ['Craft', 'Motion', 'That', 'Feels', 'Alive', '✦'];
    sWords.innerHTML = '';
    sWords.offsetHeight;
    sWords.innerHTML = words
      .map((w, i) => `<span class="reveal-word" style="--wi:${i}">${w}</span>`)
      .join('');
  };
  mount.querySelectorAll('#splitModePills .widget-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      mount.querySelectorAll('#splitModePills .widget-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      rMode = btn.dataset.rmode;
      playSplit();
    });
  });
  mount.querySelector('#splitReplayBtn')?.addEventListener('click', playSplit);
  sStage?.addEventListener('click', playSplit);
  playSplit();
}
