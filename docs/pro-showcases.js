// ============================================================================
// Floris UI — 8 Domain-Specific Flagship UI Showcases + Explicit Use-Case Guides
// ============================================================================

export function getProShowcasePromptSpec(key, p, lang) {
  const l = p.modes.light;
  const d = p.modes.dark;
  const isZh = lang === 'zh';
  const tok = `Light(bg:${l.bg}, surface:${l.surface}, primary:${l.primary}, accent:${l.accent}, border:${l.border}, success:${l.success}) | Dark(bg:${d.bg}, surface:${d.surface}, primary:${d.primary}, accent:${d.accent})`;

  const map = {
    'pro-ai-workflow': {
      tag: 'FLAGSHIP UI · AI AGENT WORKFLOW NODE CANVAS',
      title: isZh ? 'AI Agent 节点工作流画布 UI 提示词' : 'AI Agent Workflow Node Canvas Prompt',
      body: `# AI Agent 节点工作流编排画布 UI 提示词（主题：${p.nameZh}）\n令牌：${tok}\n适用场景：AI Agent 编排平台（Dify/Coze/n8n）、低代码流程引擎、数据管道。\n设计要求：点阵背景画布 + 带状态徽章与耗时显示的模块节点卡 + 动态流光连线 + 一键运行按序点亮节点状态机（Running -> Done）。`,
    },
    'pro-smart-home': {
      tag: 'FLAGSHIP UI · SMART HOME SPATIAL CONTROL',
      title: isZh ? '智能家居空间中控台 UI 提示词' : 'Smart Home Spatial Control Hub Prompt',
      body: `# 智能家居空间中控台 UI 提示词（主题：${p.nameZh}）\n令牌：${tok}\n适用场景：全屋智能中控屏、IoT 设备管理、车载 HMI 座舱。\n设计要求：温控步进表盘（实时增减温度）+ 三联设备状态开关卡（开启态使用 primary 高亮）+ 底部观影/睡眠/离家一键场景切换。`,
    },
    'pro-music-daw': {
      tag: 'FLAGSHIP UI · WEB MUSIC STUDIO DAW TIMELINE',
      title: isZh ? '在线音乐工作室多轨时间轴 UI 提示词' : 'Music Studio Multi-Track DAW Timeline Prompt',
      body: `# 音乐工作室多轨时间轴 UI 提示词（主题：${p.nameZh}）\n令牌：${tok}\n适用场景：AI 音乐工作站、播客/音频剪辑、在线视频非线性剪辑。\n设计要求：左侧轨道名与静音（M）开关 + 右侧彩色声波条块 + 播放时平滑扫过整条轨道的发光播放头（Playhead）。`,
    },
    'pro-heatmap': {
      tag: 'FLAGSHIP UI · INTERACTIVE ANALYTICS HEATMAP',
      title: isZh ? '交互式运维监控与贡献热力图 UI 提示词' : 'Interactive Analytics Heatmap UI Prompt',
      body: `# 交互式监控与贡献热力图 UI 提示词（主题：${p.nameZh}）\n令牌：${tok}\n适用场景：APM 运维监控（Datadog/Vercel Analytics）、GitHub 活跃度、留存分析。\n设计要求：14×5 单色阶主题热力矩阵（避免彩虹色污染）+ 悬停放大反馈 + 顶部实时精确指标读数条。`,
    },
    'pro-api-console': {
      tag: 'FLAGSHIP UI · DEVELOPER API PLAYGROUND & TERMINAL',
      title: isZh ? '开发者 API 调试控制台与终端 UI 提示词' : 'Developer API Playground & Terminal Prompt',
      body: `# 开发者 API 调试台与嵌入式终端 UI 提示词（主题：${p.nameZh}）\n令牌：${tok}\n适用场景：开发者文档中心（Stripe/Postman）、AI API 调试台、云服务日志终端。\n设计要求：顶部 Method 徽章 + 端点 URL + Send 按钮，下方等宽深色终端输出 \`200 OK\` 状态、响应延迟与高亮 JSON。`,
    },
    'pro-travel-card': {
      tag: 'FLAGSHIP UI · BOARDING PASS & TRAVEL ITINERARY',
      title: isZh ? '撕纸齿孔登机牌与行程管线卡 UI 提示词' : 'Boarding Pass & Travel Itinerary Card Prompt',
      body: `# 撕纸齿孔登机牌与行程卡 UI 提示词（主题：${p.nameZh}）\n令牌：${tok}\n适用场景：差旅预订 App、票务电子凭证、多段物流追踪。\n设计要求：大号等宽三字码航段 + 虚线航迹小飞机 + 虚线分割底部登机口/座位/时间三列信息，支持去程/返程一键翻转切换。`,
    },
    'pro-scheduler': {
      tag: 'FLAGSHIP UI · SMART CALENDAR & SLOT SCHEDULER',
      title: isZh ? '现代在线预约日历与时间槽选择器 UI 提示词' : 'Smart Calendar & Time-Slot Scheduler Prompt',
      body: `# 现代在线预约日历与时间槽 UI 提示词（主题：${p.nameZh}）\n令牌：${tok}\n适用场景：Cal.com 风格在线预约、会议室预定、SaaS 定时任务排期。\n设计要求：左侧 7 列紧凑日历选择日期 + 右侧高对比时间槽胶囊列表 + 点击确认预约实时反馈。`,
    },
    'pro-telemetry': {
      tag: 'FLAGSHIP UI · SYSTEM TELEMETRY & STATUS HUD',
      title: isZh ? '实时系统健康度与算力遥测面板 UI 提示词' : 'System Telemetry & Health HUD Prompt',
      body: `# 实时系统遥测与健康度面板 UI 提示词（主题：${p.nameZh}）\n令牌：${tok}\n适用场景：服务器运维大屏、AI GPU 算力监控、SaaS 实时状态页（Status Page）。\n设计要求：等宽实时百分比进度条（CPU / Memory / GPU）、呼吸绿点在线徽章与一键刷新平滑过渡。`,
    },
  };

  return map[key] || null;
}

export function initProShowcases({ getCurrentPalette, showToast, spawnParticleBurst, openPromptModal }) {
  const mount = document.getElementById('proShowcasesMount');
  if (!mount) return;

  const hmLevels = Array.from({ length: 70 }, (_, i) => (i * 7 + (i % 5) * 3) % 5);

  mount.innerHTML = `
    <div class="pro-divider">
      <div class="pro-head">
        <div>
          <span class="section-kicker">8 INDUSTRY FLAGSHIP UI PATTERNS · WITH CLEAR USE-CASE GUIDES</span>
          <h3>全网精选 8 大垂直行业顶级 UI（含明确适用场景说明 + 真实交互 + 提示词）</h3>
        </div>
        <span class="badge badge-primary">Dribbble · Awwwards · Modern SaaS</span>
      </div>

      <div class="pro-grid">
        <!-- 1. AI Workflow Node Canvas -->
        <div class="spotlight-card pro-card">
          <div class="ui-panel-bar">
            <div><span class="badge badge-primary">AI Agent Studio</span><strong>节点工作流编排画布</strong></div>
            <div class="card-head-actions">
              <button class="btn btn-outline btn-sm" id="proWfRun" type="button">▶ Run Flow</button>
              <button class="prompt-trigger-btn" data-pro-prompt="pro-ai-workflow" type="button">✦ 提示词</button>
            </div>
          </div>
          <div class="pro-usecase"><strong>适合用于：</strong><span>AI Agent 编排平台（Dify / Coze / n8n）、低代码自动化工作流、数据清洗管线。</span></div>
          <div class="pro-stage wf-canvas">
            <div class="wf-nodes" id="proWfNodes">
              <div class="wf-node is-done" data-wfn="0"><small>INPUT · 0.1s</small><strong>Prompt Trigger</strong></div>
              <div class="wf-wire"></div>
              <div class="wf-node is-running" data-wfn="1"><small>LLM · 0.6s</small><strong>Token Reasoner</strong></div>
              <div class="wf-wire"></div>
              <div class="wf-node" data-wfn="2"><small>OUTPUT</small><strong>UI Code JSON</strong></div>
            </div>
            <div class="hm-readout"><span id="proWfStatus">Pipeline ready · Click "▶ Run Flow" to simulate</span><span>3 nodes · 99.4%</span></div>
          </div>
        </div>

        <!-- 2. Smart Home Spatial Hub -->
        <div class="spotlight-card pro-card">
          <div class="ui-panel-bar">
            <div><span class="badge badge-accent">Smart Home / HMI</span><strong>空间温控与设备中控台</strong></div>
            <button class="prompt-trigger-btn" data-pro-prompt="pro-smart-home" type="button">✦ 提示词</button>
          </div>
          <div class="pro-usecase"><strong>适合用于：</strong><span>全屋智能家居中控屏、IoT 物联网设备后台、新能源车载智能座舱 HMI。</span></div>
          <div class="pro-stage">
            <div class="sh-top">
              <div class="sh-dial">
                <button class="btn btn-outline btn-sm" id="shMinus" type="button">−</button>
                <span class="sh-temp" id="shTempVal">22°C</span>
                <button class="btn btn-outline btn-sm" id="shPlus" type="button">＋</button>
              </div>
              <div class="widget-mode-pills" id="shScenes">
                <button class="widget-pill active" data-t="22" type="button">🎬 观影</button>
                <button class="widget-pill" data-t="24" type="button">🌙 睡眠</button>
              </div>
            </div>
            <div class="sh-devices">
              <button class="sh-dev is-on" data-sh-dev type="button">💡 客厅主灯<span>已开启 · 70%</span></button>
              <button class="sh-dev is-on" data-sh-dev type="button">❄ 新风空调<span>制冷中</span></button>
              <button class="sh-dev" data-sh-dev type="button">🪟 电动窗帘<span>已闭合</span></button>
            </div>
          </div>
        </div>

        <!-- 3. Music Studio DAW Timeline -->
        <div class="spotlight-card pro-card">
          <div class="ui-panel-bar">
            <div><span class="badge badge-secondary">Audio / Video DAW</span><strong>多轨声波时间轴工作站</strong></div>
            <div class="card-head-actions">
              <button class="btn btn-outline btn-sm" id="dawPlayBtn" type="button">▶ Play</button>
              <button class="prompt-trigger-btn" data-pro-prompt="pro-music-daw" type="button">✦ 提示词</button>
            </div>
          </div>
          <div class="pro-usecase"><strong>适合用于：</strong><span>AI 音乐生成工作站、在线播客/音频剪辑工具、Web 视频非线性剪辑器。</span></div>
          <div class="pro-stage">
            <div class="daw-tracks" id="dawTracks">
              <div class="daw-playhead"></div>
              <div class="daw-row">
                <div class="daw-label"><span>Vocals</span><button class="daw-mute" type="button">M</button></div>
                <div class="daw-lane"><div class="daw-clip" style="left:6%;width:58%"></div></div>
              </div>
              <div class="daw-row">
                <div class="daw-label"><span>Synth</span><button class="daw-mute" type="button">M</button></div>
                <div class="daw-lane"><div class="daw-clip is-accent" style="left:18%;width:72%"></div></div>
              </div>
              <div class="daw-row">
                <div class="daw-label"><span>Drums</span><button class="daw-mute" type="button">M</button></div>
                <div class="daw-lane"><div class="daw-clip" style="left:2%;width:88%"></div></div>
              </div>
            </div>
          </div>
        </div>

        <!-- 4. Interactive Analytics Heatmap -->
        <div class="spotlight-card pro-card">
          <div class="ui-panel-bar">
            <div><span class="badge badge-soft">Observability</span><strong>交互式监控与贡献热力图</strong></div>
            <button class="prompt-trigger-btn" data-pro-prompt="pro-heatmap" type="button">✦ 提示词</button>
          </div>
          <div class="pro-usecase"><strong>适合用于：</strong><span>APM 运维监控（Datadog / Vercel Analytics）、GitHub 活跃度、用户留存分析后台。</span></div>
          <div class="pro-stage">
            <div class="hm-readout"><span id="hmInfo">悬停任意色块查看当日请求与延迟</span><span>14 Weeks</span></div>
            <div class="hm-grid" id="proHmGrid">
              ${hmLevels.map((lv, i) => `<button type="button" class="hm-cell hm-lv-${lv}" data-day="Day ${i + 1}" data-reqs="${(lv + 1) * 420 + (i % 9) * 17}" aria-label="Day ${i + 1}"></button>`).join('')}
            </div>
          </div>
        </div>

        <!-- 5. Developer API Playground & Terminal -->
        <div class="spotlight-card pro-card">
          <div class="ui-panel-bar">
            <div><span class="badge badge-primary">DevTool / API</span><strong>API 调试台与嵌入式终端</strong></div>
            <button class="prompt-trigger-btn" data-pro-prompt="pro-api-console" type="button">✦ 提示词</button>
          </div>
          <div class="pro-usecase"><strong>适合用于：</strong><span>开发者文档中心（Stripe / Postman）、AI 模型 API 调试控制台、云端日志终端。</span></div>
          <div class="pro-stage">
            <div class="api-url-bar">
              <span class="api-method">POST</span>
              <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">/v1/themes/export</span>
              <button class="btn btn-primary btn-sm" id="proApiSend" type="button">Send ▶</button>
            </div>
            <pre class="api-term" id="proApiTerm">// Click "Send ▶" to test live palette payload
{
  "status": 200,
  "latency": "16ms",
  "wcag": "AAA Verified"
}</pre>
          </div>
        </div>

        <!-- 6. Boarding Pass & Travel Itinerary -->
        <div class="spotlight-card pro-card">
          <div class="ui-panel-bar">
            <div><span class="badge badge-accent">Travel / Ticket</span><strong>撕纸齿孔登机牌与行程卡</strong></div>
            <div class="card-head-actions">
              <button class="btn btn-outline btn-sm" id="bpFlipBtn" type="button">⇄ 切换返程</button>
              <button class="prompt-trigger-btn" data-pro-prompt="pro-travel-card" type="button">✦ 提示词</button>
            </div>
          </div>
          <div class="pro-usecase"><strong>适合用于：</strong><span>差旅机酒预订平台、演唱会/展馆电子票凭证、多段物流节点追踪卡。</span></div>
          <div class="pro-stage">
            <div class="bp-card">
              <div class="bp-route">
                <div><div class="bp-code" id="bpFrom">HGH</div><small id="bpFromCity">杭州萧山</small></div>
                <div class="bp-line"><span>✈</span></div>
                <div style="text-align:right"><div class="bp-code" id="bpTo">TYO</div><small id="bpToCity">东京羽田</small></div>
              </div>
              <div class="bp-meta">
                <div><span>FLIGHT</span><strong id="bpFlight">FL 802</strong></div>
                <div><span>GATE</span><strong>B14</strong></div>
                <div><span>SEAT</span><strong>08A · First</strong></div>
              </div>
            </div>
          </div>
        </div>

        <!-- 7. Smart Calendar & Slot Scheduler -->
        <div class="spotlight-card pro-card">
          <div class="ui-panel-bar">
            <div><span class="badge badge-secondary">Booking / Cal</span><strong>在线预约日历与时间槽</strong></div>
            <button class="prompt-trigger-btn" data-pro-prompt="pro-scheduler" type="button">✦ 提示词</button>
          </div>
          <div class="pro-usecase"><strong>适合用于：</strong><span>Cal.com / Calendly 风格预约系统、顾问/医疗挂号、会议室预定与定时任务排期。</span></div>
          <div class="pro-stage">
            <div class="cal-split">
              <div class="cal-days" id="proCalDays">
                ${Array.from({ length: 14 }, (_, i) => `<button type="button" class="cal-day ${i === 4 ? 'active' : ''}" data-d="${i + 15}">${i + 15}</button>`).join('')}
              </div>
              <div class="cal-slots" id="proCalSlots">
                <button type="button" class="cal-slot">10:00 AM</button>
                <button type="button" class="cal-slot active">02:30 PM</button>
                <button type="button" class="cal-slot">04:15 PM</button>
                <button type="button" class="btn btn-primary btn-sm burst-btn" id="proCalBook">确认预约 ✓</button>
              </div>
            </div>
          </div>
        </div>

        <!-- 8. System Health Telemetry HUD -->
        <div class="spotlight-card pro-card">
          <div class="ui-panel-bar">
            <div><span class="badge badge-soft">Status / Ops</span><strong>系统健康度与算力遥测面板</strong></div>
            <div class="card-head-actions">
              <button class="btn btn-outline btn-sm" id="proTelRefresh" type="button">↻ 刷新采样</button>
              <button class="prompt-trigger-btn" data-pro-prompt="pro-telemetry" type="button">✦ 提示词</button>
            </div>
          </div>
          <div class="pro-usecase"><strong>适合用于：</strong><span>服务器运维监控大屏、AI GPU 算力资源控制台、SaaS 官方实时健康状态页。</span></div>
          <div class="pro-stage">
            <div class="tel-bars">
              <div class="tel-row">
                <div class="tel-head"><span>AI GPU Cluster</span><strong id="telGpuVal">64%</strong></div>
                <div class="budget-track"><div class="budget-fill" id="telGpuBar" style="width:64%"></div></div>
              </div>
              <div class="tel-row">
                <div class="tel-head"><span>Edge Memory</span><strong id="telMemVal">48%</strong></div>
                <div class="budget-track"><div class="budget-fill" id="telMemBar" style="width:48%"></div></div>
              </div>
              <div class="tel-row">
                <div class="tel-head"><span>API Uptime (30d)</span><strong>99.98%</strong></div>
                <div class="budget-track"><div class="budget-fill" style="width:99%"></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  mount.querySelectorAll('[data-pro-prompt]').forEach((btn) => {
    btn.addEventListener('click', () => openPromptModal(btn.dataset.proPrompt));
  });

  // 1. Workflow Run Simulation
  mount.querySelector('#proWfRun')?.addEventListener('click', (e) => {
    const nodes = [...mount.querySelectorAll('#proWfNodes .wf-node')];
    const st = mount.querySelector('#proWfStatus');
    nodes.forEach((n) => n.classList.remove('is-running', 'is-done'));
    nodes[0]?.classList.add('is-running');
    if (st) st.textContent = 'Running Node 1/3: Prompt Trigger...';
    setTimeout(() => {
      nodes[0]?.classList.replace('is-running', 'is-done');
      nodes[1]?.classList.add('is-running');
      if (st) st.textContent = 'Running Node 2/3: LLM Token Reasoner...';
    }, 450);
    setTimeout(() => {
      nodes[1]?.classList.replace('is-running', 'is-done');
      nodes[2]?.classList.add('is-done');
      if (st) st.textContent = '✓ Workflow completed in 0.9s!';
      spawnParticleBurst(e);
    }, 1050);
  });

  // 2. Smart Home Dial & Devices
  let temp = 22;
  const setTemp = (v) => {
    temp = Math.max(16, Math.min(30, v));
    if (mount.querySelector('#shTempVal')) mount.querySelector('#shTempVal').textContent = `${temp}°C`;
  };
  mount.querySelector('#shMinus')?.addEventListener('click', () => setTemp(temp - 1));
  mount.querySelector('#shPlus')?.addEventListener('click', () => setTemp(temp + 1));
  mount.querySelectorAll('#shScenes .widget-pill').forEach((b) => {
    b.addEventListener('click', () => {
      mount.querySelectorAll('#shScenes .widget-pill').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      setTemp(Number(b.dataset.t));
    });
  });
  mount.querySelectorAll('[data-sh-dev]').forEach((d) => {
    d.addEventListener('click', () => d.classList.toggle('is-on'));
  });

  // 3. DAW Play & Mute
  mount.querySelector('#dawPlayBtn')?.addEventListener('click', (e) => {
    const playing = mount.querySelector('#dawTracks')?.classList.toggle('is-playing');
    e.currentTarget.textContent = playing ? '❚❚ Stop' : '▶ Play';
  });
  mount.querySelectorAll('.daw-mute').forEach((m) => {
    m.addEventListener('click', () => {
      m.classList.toggle('is-muted');
      m.closest('.daw-row')?.classList.toggle('is-muted');
    });
  });

  // 4. Heatmap Hover
  const hmInfo = mount.querySelector('#hmInfo');
  mount.querySelectorAll('#proHmGrid .hm-cell').forEach((cell) => {
    cell.addEventListener('pointerenter', () => {
      if (hmInfo) hmInfo.textContent = `${cell.dataset.day} · ${cell.dataset.reqs} API calls · 14ms avg`;
    });
  });

  // 5. API Send
  mount.querySelector('#proApiSend')?.addEventListener('click', (e) => {
    const p = getCurrentPalette();
    const term = mount.querySelector('#proApiTerm');
    if (term) {
      term.textContent = JSON.stringify(
        {
          status: 200,
          latency: `${11 + Math.floor(Math.random() * 14)}ms`,
          theme: p.id,
          name: p.nameZh,
          primary: p.modes.light.primary,
          wcagBody: `${p.wcag.lightBody}:1 AAA`,
        },
        null,
        2
      );
    }
    spawnParticleBurst(e);
  });

  // 6. Boarding Pass Return Toggle
  let isReturn = false;
  mount.querySelector('#bpFlipBtn')?.addEventListener('click', () => {
    isReturn = !isReturn;
    if (mount.querySelector('#bpFrom')) mount.querySelector('#bpFrom').textContent = isReturn ? 'TYO' : 'HGH';
    if (mount.querySelector('#bpFromCity')) mount.querySelector('#bpFromCity').textContent = isReturn ? '东京羽田' : '杭州萧山';
    if (mount.querySelector('#bpTo')) mount.querySelector('#bpTo').textContent = isReturn ? 'HGH' : 'TYO';
    if (mount.querySelector('#bpToCity')) mount.querySelector('#bpToCity').textContent = isReturn ? '杭州萧山' : '东京羽田';
    if (mount.querySelector('#bpFlight')) mount.querySelector('#bpFlight').textContent = isReturn ? 'FL 803' : 'FL 802';
  });

  // 7. Calendar & Slot Picker
  let pickedDay = '19';
  let pickedSlot = '02:30 PM';
  mount.querySelectorAll('#proCalDays .cal-day').forEach((d) => {
    d.addEventListener('click', () => {
      mount.querySelectorAll('#proCalDays .cal-day').forEach((x) => x.classList.remove('active'));
      d.classList.add('active');
      pickedDay = d.dataset.d;
    });
  });
  mount.querySelectorAll('#proCalSlots .cal-slot').forEach((s) => {
    s.addEventListener('click', () => {
      mount.querySelectorAll('#proCalSlots .cal-slot').forEach((x) => x.classList.remove('active'));
      s.classList.add('active');
      pickedSlot = s.textContent;
    });
  });
  mount.querySelector('#proCalBook')?.addEventListener('click', () => {
    showToast(`✓ 已预约 12月${pickedDay}日 ${pickedSlot}`);
  });

  // 8. Telemetry Refresh
  mount.querySelector('#proTelRefresh')?.addEventListener('click', () => {
    const g = 35 + Math.floor(Math.random() * 55);
    const m = 30 + Math.floor(Math.random() * 50);
    if (mount.querySelector('#telGpuVal')) mount.querySelector('#telGpuVal').textContent = `${g}%`;
    if (mount.querySelector('#telGpuBar')) mount.querySelector('#telGpuBar').style.width = `${g}%`;
    if (mount.querySelector('#telMemVal')) mount.querySelector('#telMemVal').textContent = `${m}%`;
    if (mount.querySelector('#telMemBar')) mount.querySelector('#telMemBar').style.width = `${m}%`;
  });
}
