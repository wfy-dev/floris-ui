// ============================================================================
// Floris UI — Full Interactive Component Library (Web 8 + Mobile 7 Categories)
// Modular ES engine rendered into #webKitMount and #mobileKitMount
// ============================================================================

export function getKitPromptSpec(key, p, lang) {
  const l = p.modes.light;
  const d = p.modes.dark;
  const isZh = lang === 'zh';
  const tok = `Light(bg:${l.bg}, surface:${l.surface}, fg:${l.fg}, primary:${l.primary}, accent:${l.accent}, border:${l.border}, ring:${l.ring}, danger:${l.danger}) | Dark(bg:${d.bg}, surface:${d.surface}, fg:${d.fg}, primary:${d.primary}, accent:${d.accent})`;

  const map = {
    'web-kit-1': {
      tag: 'WEB KIT 01 · INPUT & FORM CONTROLS',
      title: isZh ? '网页端 01 · 输入与表单交互组件提示词' : 'Web Kit 01 · Input & Form Controls Prompt',
      body: `# 网页端输入与表单交互组件提示词（主题：${p.nameZh}）\n令牌：${tok}\n请实现完整表单交互套件：\n1. 文本/密码/搜索输入框与实时表单校验（聚焦态 \`--floris-ring\` 3px 柔光，错误态 \`--floris-danger\` 红框+底部错误提示）；\n2. 4 位 OTP 验证码自动跳格输入 + 数字步进；\n3. Select 下拉选择、级联选择、Switch 开关、Slider 滑块、星级评分 Rate（悬停缩放 + 金色高亮）及拖拽上传区域（dragover 高亮虚线框）。`,
    },
    'web-kit-2': {
      tag: 'WEB KIT 02 · BUTTONS & ACTION BARS',
      title: isZh ? '网页端 02 · 按钮与操作交互组件提示词' : 'Web Kit 02 · Buttons & Action Bars Prompt',
      body: `# 网页端按钮与操作交互提示词（主题：${p.nameZh}）\n令牌：${tok}\n请实现：主/次/危险/文字/图标 5 种按钮层级、ButtonGroup 视图切换组、Segmented 分段控制器、Dropdown 更多操作菜单，以及多选后平滑浮现的「批量操作栏」（含已选计数、批量导出与删除确认）。`,
    },
    'web-kit-3': {
      tag: 'WEB KIT 03 · NAVIGATION & PAGINATION',
      title: isZh ? '网页端 03 · 导航与页面切换组件提示词' : 'Web Kit 03 · Navigation & Pagination Prompt',
      body: `# 网页端导航与页面切换提示词（主题：${p.nameZh}）\n令牌：${tok}\n请实现：Breadcrumb 面包屑路径、可点击切换的 3 步 Steps 流程步骤条（已完成用 \`--floris-success\` 绿标、进行中用 \`--floris-primary\`）、可折叠侧边菜单以及带页码高亮与上下翻页的 Pagination 分页器。`,
    },
    'web-kit-4': {
      tag: 'WEB KIT 04 · DATA TABLE, TREE & TIMELINE',
      title: isZh ? '网页端 04 · 数据展示与筛选组件提示词' : 'Web Kit 04 · Data Table, Tree & Timeline Prompt',
      body: `# 网页端数据展示与筛选提示词（主题：${p.nameZh}）\n令牌：${tok}\n请实现：支持点击表头排序与行勾选的 Table 数据表、可折叠展开的 Tree 组织/权限目录树、带主题色节点的 Timeline 物流/审批时间线，以及语义化 Tag/Badge 与统计卡片。`,
    },
    'web-kit-5': {
      tag: 'WEB KIT 05 · OVERLAYS & FEEDBACK',
      title: isZh ? '网页端 05 · 弹层与反馈组件提示词' : 'Web Kit 05 · Overlays & Feedback Prompt',
      body: `# 网页端弹层与反馈提示词（主题：${p.nameZh}）\n令牌：${tok}\n请实现：Popconfirm 删除前二次确认气泡、Popover 悬浮信息卡、Toast 轻提示、系统 Notification 通知条、流光 Skeleton 骨架屏与空状态/错误态占位卡片。`,
    },
    'web-kit-6': {
      tag: 'WEB KIT 06 · TRANSFER, CAROUSEL & ACCORDION',
      title: isZh ? '网页端 06 · 选择、穿梭框与复杂交互提示词' : 'Web Kit 06 · Transfer, Carousel & Accordion Prompt',
      body: `# 网页端复杂交互组件提示词（主题：${p.nameZh}）\n令牌：${tok}\n请实现：支持点击左右双向穿梭的 Transfer 权限穿梭框、带左右切换箭头的主题渐变 Carousel 轮播图、单开互斥的 Accordion 手风琴折叠面板，以及实时预览取色的 ColorPicker。`,
    },
    'web-kit-7': {
      tag: 'WEB KIT 07 · PROGRESS, CAPTCHA & RESULTS',
      title: isZh ? '网页端 07 · 状态、滑块验证与结果页提示词' : 'Web Kit 07 · Progress, Captcha & Result Prompt',
      body: `# 网页端状态与安全验证组件提示词（主题：${p.nameZh}）\n令牌：${tok}\n请实现：动态进度条 Progress（支持一键推进与完成态切换）、拖动到 95% 自动解锁的「滑块安全验证」条、骨架屏 Loading 及成功/失败/404 紧凑 Result 状态卡。`,
    },
    'web-kit-8': {
      tag: 'WEB KIT 08 · LAYOUT & 8 INTERACTION STATES',
      title: isZh ? '网页端 08 · 布局与 8 大交互状态规范提示词' : 'Web Kit 08 · Layout & 8 Interaction States Prompt',
      body: `# 网页端布局与 8 大交互状态提示词（主题：${p.nameZh}）\n令牌：${tok}\n严格为所有交互元素定义完整 8 态：Default、Hover（surfaceTint + primary 边框）、Active（scale 0.96）、Disabled（opacity 0.42）、Loading、Error（danger 边框）、Selected（2px primary 环）、Focus（3px ring 外发光），并配合响应式 Grid 栅格、Divider 与回到顶部按钮。`,
    },
    'mob-kit-1': {
      tag: 'MOBILE KIT 01 · NAVBAR, TABBAR & STEPS',
      title: isZh ? '移动端 01 · 导航、步骤条与侧边抽屉提示词' : 'Mobile Kit 01 · Navigation & Drawer Prompt',
      body: `# 移动端导航与页面切换提示词（主题：${p.nameZh}）\n令牌：${tok}\n在手机安全区内实现：顶部带返回/标题/更多的 NavBar、吸顶分类 Tabs、紧凑 3 步流程条、可滑出侧边 Drawer 与底部 44×44pt 拇指友好 TabBar。`,
    },
    'mob-kit-2': {
      tag: 'MOBILE KIT 02 · PICKER, STEPPER & SEARCHBAR',
      title: isZh ? '移动端 02 · 底部滚轮 Picker、步进器与搜索提示词' : 'Mobile Kit 02 · Picker, Stepper & SearchBar Prompt',
      body: `# 移动端输入与表单提示词（主题：${p.nameZh}）\n令牌：${tok}\n遵循移动端单手习惯：用「底部滚轮 Picker」替代 PC 下拉框，配合带热搜胶囊的 SearchBar、Stepper 数量步进器、大触控区 Switch 开关与实时红框校验。`,
    },
    'mob-kit-3': {
      tag: 'MOBILE KIT 03 · STICKY ACTION BAR & FAB',
      title: isZh ? '移动端 03 · 底部固定操作栏与悬浮按钮提示词' : 'Mobile Kit 03 · Sticky Action Bar & FAB Prompt',
      body: `# 移动端按钮与底部操作栏提示词（主题：${p.nameZh}）\n令牌：${tok}\n核心操作集中在拇指热区：实现底部安全区固定操作栏（主按钮+次按钮）、分段筛选器 Segmented、右下角悬浮 FAB 按钮与多选批量操作栏。`,
    },
    'mob-kit-4': {
      tag: 'MOBILE KIT 04 · ACTIONSHEET, BOTTOMSHEET & DIALOG',
      title: isZh ? '移动端 04 · 动作面板、底部弹窗与轻提示提示词' : 'Mobile Kit 04 · ActionSheet, BottomSheet & Dialog Prompt',
      body: `# 移动端弹层与反馈提示词（主题：${p.nameZh}）\n令牌：${tok}\n弹窗保持轻量：优先实现底部上滑 ActionSheet（拍照/相册/取消）、弹簧 BottomSheet 抽屉、居中轻量确认 Dialog 与顶部/底部 Toast 轻提示。`,
    },
    'mob-kit-5': {
      tag: 'MOBILE KIT 05 · CELL, GRID, SWIPER & TIMELINE',
      title: isZh ? '移动端 05 · 列表项、宫格、轮播与时间线提示词' : 'Mobile Kit 05 · Cell, Grid, Swiper & Timeline Prompt',
      body: `# 移动端列表与数据展示提示词（主题：${p.nameZh}）\n令牌：${tok}\n实现：4 宫格金刚区功能入口、可左右切换的 Banner Swiper 轮播卡、带徽章与右侧箭头的标准 Cell 列表项，以及紧凑物流 Timeline 时间线。`,
    },
    'mob-kit-6': {
      tag: 'MOBILE KIT 06 · SWIPE-DELETE, PULL-REFRESH & CAPTCHA',
      title: isZh ? '移动端 06 · 左滑删除、下拉刷新与手势交互提示词' : 'Mobile Kit 06 · Gestures, Swipe-Delete & Pull-Refresh Prompt',
      body: `# 移动端手势与特殊交互提示词（主题：${p.nameZh}）\n令牌：${tok}\n实现高频触控手势：列表项左滑露出「删除」红底按钮、顶部下拉刷新状态反馈、长按弹出快捷菜单，以及移动端滑块安全验证。`,
    },
    'mob-kit-7': {
      tag: 'MOBILE KIT 07 · SAFE AREA, 44PT TARGET & OFFLINE',
      title: isZh ? '移动端 07 · 安全区、拇指热区与弱网适配提示词' : 'Mobile Kit 07 · Safe Area, 44pt & Offline Adaptation Prompt',
      body: `# 移动端特有适配组件提示词（主题：${p.nameZh}）\n令牌：${tok}\n保障真机体验：顶部刘海/灵动岛 \`env(safe-area-inset-top)\`、底部 Home Bar \`env(safe-area-inset-bottom)\` 安全区按钮、所有可点击热区 >= 44×44pt、键盘上推适配与离线/弱网横幅重试条。`,
    },
  };

  return map[key] || null;
}

export function initKitLibrary({ showToast, spawnParticleBurst, openPromptModal }) {
  renderWebKit({ showToast, spawnParticleBurst, openPromptModal });
  renderMobileKit({ showToast, spawnParticleBurst, openPromptModal });
}

function renderWebKit({ showToast, spawnParticleBurst, openPromptModal }) {
  const mount = document.getElementById('webKitMount');
  if (!mount) return;

  const cats = [
    ['1', '1. 输入与表单'],
    ['2', '2. 按钮与操作'],
    ['3', '3. 导航与分页'],
    ['4', '4. 数据与筛选'],
    ['5', '5. 弹层与反馈'],
    ['6', '6. 穿梭与复杂交互'],
    ['7', '7. 状态与验证'],
    ['8', '8. 布局与 8 大状态'],
  ];

  mount.innerHTML = `
    <div class="kit-cat-bar" id="webKitCatBar">
      ${cats.map(([id, label], i) => `<button class="kit-cat-btn ${i === 0 ? 'active' : ''}" data-wk="${id}" type="button">${label}</button>`).join('')}
    </div>
    <div class="kit-stage">
      <!-- 1. Input & Forms -->
      <div class="kit-panel active" data-wk-panel="1">
        <div class="ui-panel-bar">
          <div><span class="badge badge-primary">01 · Forms</span><strong>输入、验证码、评分、上传与实时校验</strong></div>
          <button class="prompt-trigger-btn" data-kit-prompt="web-kit-1" type="button">✦ 复制此分类提示词</button>
        </div>
        <div class="kit-grid-2">
          <div class="kit-card">
            <div class="kit-card-title"><strong>实时校验输入框 &amp; 级联选择</strong><span>Input / Select / Validation</span></div>
            <input type="email" id="wkEmailInput" class="kit-input" placeholder="输入邮箱测试实时校验 (如 hi@floris.ui)..." value="hi@floris.ui" />
            <div class="kit-err-msg" id="wkEmailErr"></div>
            <div class="kit-row">
              <select class="kit-select" style="flex:1"><option>浙江省 / 杭州市 / 西湖区</option><option>上海市 / 静安区</option><option>北京市 / 朝阳区</option></select>
              <input type="date" class="kit-input" style="flex:1" value="2026-12-31" />
            </div>
          </div>
          <div class="kit-card">
            <div class="kit-card-title"><strong>4 位 OTP 验证码 &amp; 星级评分</strong><span>OTP / Rate</span></div>
            <div class="kit-otp-row" id="wkOtpRow">
              <input class="kit-otp" maxlength="1" value="5" /><input class="kit-otp" maxlength="1" value="2" />
              <input class="kit-otp" maxlength="1" value="0" /><input class="kit-otp" maxlength="1" value="9" />
            </div>
            <div class="kit-row">
              <div class="kit-rate" id="wkRate">
                ${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="kit-star ${n <= 4 ? 'is-on' : ''}" data-star="${n}">★</button>`).join('')}
              </div>
              <span class="badge badge-soft" id="wkRateLabel">4.0 / 5.0</span>
            </div>
          </div>
          <div class="kit-card span-2">
            <div class="kit-card-title"><strong>拖拽上传区域（模拟）</strong><span>Drag &amp; Drop Upload</span></div>
            <div class="kit-upload-zone" id="wkUploadZone">☁ 点击或拖拽文件至此上传（支持 PNG / SVG / JSON）</div>
          </div>
        </div>
      </div>

      <!-- 2. Buttons & Actions -->
      <div class="kit-panel" data-wk-panel="2">
        <div class="ui-panel-bar">
          <div><span class="badge badge-primary">02 · Actions</span><strong>按钮层级、按钮组、下拉操作与批量操作栏</strong></div>
          <button class="prompt-trigger-btn" data-kit-prompt="web-kit-2" type="button">✦ 复制此分类提示词</button>
        </div>
        <div class="kit-grid-2">
          <div class="kit-card">
            <div class="kit-card-title"><strong>完整按钮语义层级</strong><span>Primary / Secondary / Danger / Ghost</span></div>
            <div class="kit-row">
              <button class="btn btn-primary btn-sm" type="button">主按钮</button>
              <button class="btn btn-secondary btn-sm" type="button">次按钮</button>
              <button class="btn btn-sm kit-btn-danger" type="button">危险删除</button>
              <button class="btn btn-sm kit-btn-ghost" type="button">文字按钮</button>
              <button class="btn btn-outline btn-sm" type="button">★ 收藏</button>
            </div>
          </div>
          <div class="kit-card">
            <div class="kit-card-title"><strong>按钮组 &amp; 分段筛选</strong><span>ButtonGroup / Segmented</span></div>
            <div class="kit-btn-group" id="wkBtnGroup">
              <button type="button" class="active">全部 (27)</button>
              <button type="button">待处理 (4)</button>
              <button type="button">已完成 (23)</button>
            </div>
          </div>
          <div class="kit-card span-2">
            <div class="kit-card-title"><strong>选中后浮现 · 批量操作栏</strong><span>Batch Action Bar</span></div>
            <div class="kit-batch-bar">
              <span>已选中 <strong id="wkBatchCount">3</strong> 项数据</span>
              <div class="kit-row">
                <button class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:inherit" id="wkBatchExport" type="button">↓ 批量导出</button>
                <button class="btn btn-sm kit-btn-danger" id="wkBatchDel" type="button">🗑 批量删除</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. Navigation -->
      <div class="kit-panel" data-wk-panel="3">
        <div class="ui-panel-bar">
          <div><span class="badge badge-primary">03 · Navigation</span><strong>面包屑、交互式步骤条与分页器</strong></div>
          <button class="prompt-trigger-btn" data-kit-prompt="web-kit-3" type="button">✦ 复制此分类提示词</button>
        </div>
        <div class="kit-grid-2">
          <div class="kit-card span-2">
            <div class="kit-card-title"><strong>面包屑路径 &amp; 可点击步骤条</strong><span>Breadcrumb / Steps</span></div>
            <div class="kit-breadcrumb"><span>首页</span><span>/</span><span>设计系统</span><span>/</span><strong>交互组件库</strong></div>
            <div class="kit-steps" id="wkSteps">
              <div class="kit-step is-done" data-step="1"><span class="kit-step-num">✓</span><div><strong>1. 选择主题</strong></div></div>
              <div class="kit-step is-active" data-step="2"><span class="kit-step-num">2</span><div><strong>2. 配置组件</strong></div></div>
              <div class="kit-step" data-step="3"><span class="kit-step-num">3</span><div><strong>3. 复制提示词</strong></div></div>
            </div>
          </div>
          <div class="kit-card span-2">
            <div class="kit-card-title"><strong>分页器</strong><span>Pagination</span></div>
            <div class="kit-pagination" id="wkPagination">
              <button class="kit-page-btn" data-pg="prev" type="button">‹</button>
              <button class="kit-page-btn active" data-pg="1" type="button">1</button>
              <button class="kit-page-btn" data-pg="2" type="button">2</button>
              <button class="kit-page-btn" data-pg="3" type="button">3</button>
              <button class="kit-page-btn" data-pg="4" type="button">4</button>
              <button class="kit-page-btn" data-pg="next" type="button">›</button>
            </div>
          </div>
        </div>
      </div>

      <!-- 4. Data Display -->
      <div class="kit-panel" data-wk-panel="4">
        <div class="ui-panel-bar">
          <div><span class="badge badge-primary">04 · Data Display</span><strong>可勾选排序表格、树形目录与时间线</strong></div>
          <button class="prompt-trigger-btn" data-kit-prompt="web-kit-4" type="button">✦ 复制此分类提示词</button>
        </div>
        <div class="kit-grid-2">
          <div class="kit-card span-2">
            <div class="kit-card-title"><strong>数据表格（点击表头排序）</strong><span>Sortable Table</span></div>
            <div class="kit-table-wrap">
              <table class="kit-table" id="wkTable">
                <thead><tr><th><input type="checkbox" checked /></th><th data-sort="name">主题名称 ↕</th><th>模式</th><th data-sort="score">对比度 ↕</th><th>状态</th></tr></thead>
                <tbody>
                  <tr><td><input type="checkbox" checked /></td><td>锦瑟 · 雾蓝月白</td><td>Light / Dark</td><td>15.53:1</td><td><span class="badge badge-primary">AAA</span></td></tr>
                  <tr><td><input type="checkbox" /></td><td>青花靛蓝 · 冰蓝菊影</td><td>Light / Dark</td><td>16.21:1</td><td><span class="badge badge-primary">AAA</span></td></tr>
                  <tr><td><input type="checkbox" /></td><td>墨红丝绒 · 玉梅霜白</td><td>Light / Dark</td><td>15.90:1</td><td><span class="badge badge-accent">AAA</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="kit-card">
            <div class="kit-card-title"><strong>树形目录</strong><span>Tree</span></div>
            <div class="kit-tree">
              <details open><summary>📁 Floris Design System</summary>
                <details open><summary>📂 tokens/</summary><div style="padding-left:1rem">📄 palettes.json (27)</div></details>
                <details><summary>📂 themes/</summary><div style="padding-left:1rem">📄 floris-v4.css</div></details>
              </details>
            </div>
          </div>
          <div class="kit-card">
            <div class="kit-card-title"><strong>审批 / 物流时间线</strong><span>Timeline</span></div>
            <div class="kit-timeline">
              <div class="kit-tl-item"><strong>Docker 容器构建完成</strong><span>刚刚 · v1.4</span></div>
              <div class="kit-tl-item"><strong>新增 15 套组件提示词</strong><span>2 分钟前</span></div>
              <div class="kit-tl-item"><strong>27 套配色 WCAG AAA 通过</strong><span>今日</span></div>
            </div>
          </div>
        </div>
      </div>

      <!-- 5. Overlays & Feedback -->
      <div class="kit-panel" data-wk-panel="5">
        <div class="ui-panel-bar">
          <div><span class="badge badge-primary">05 · Feedback</span><strong>气泡确认、轻提示、骨架屏与空状态</strong></div>
          <button class="prompt-trigger-btn" data-kit-prompt="web-kit-5" type="button">✦ 复制此分类提示词</button>
        </div>
        <div class="kit-grid-2">
          <div class="kit-card">
            <div class="kit-card-title"><strong>Popconfirm 二次确认 &amp; Toast</strong><span>Interactive Overlays</span></div>
            <div class="kit-row">
              <div class="kit-pop-wrap">
                <button class="btn btn-sm kit-btn-danger" id="wkPopBtn" type="button">删除项目 ▾</button>
                <div class="kit-popover" id="wkPopover">
                  <p style="margin:0 0 0.5rem">确认永久删除该配置吗？</p>
                  <div class="kit-row">
                    <button class="btn btn-outline btn-sm" id="wkPopCancel" type="button">取消</button>
                    <button class="btn btn-sm kit-btn-danger" id="wkPopOk" type="button">确认删除</button>
                  </div>
                </div>
              </div>
              <button class="btn btn-primary btn-sm" id="wkToastBtn" type="button">触发 Toast 通知</button>
            </div>
          </div>
          <div class="kit-card">
            <div class="kit-card-title"><strong>流光骨架屏 Skeleton</strong><span>Loading State</span></div>
            <div class="kit-skeleton" style="width:60%"></div>
            <div class="kit-skeleton" style="width:92%"></div>
            <div class="kit-skeleton" style="width:76%"></div>
          </div>
        </div>
      </div>

      <!-- 6. Complex Interactions -->
      <div class="kit-panel" data-wk-panel="6">
        <div class="ui-panel-bar">
          <div><span class="badge badge-primary">06 · Complex</span><strong>权限穿梭框、轮播图与手风琴</strong></div>
          <button class="prompt-trigger-btn" data-kit-prompt="web-kit-6" type="button">✦ 复制此分类提示词</button>
        </div>
        <div class="kit-grid-2">
          <div class="kit-card">
            <div class="kit-card-title"><strong>点击穿梭框（Transfer）</strong><span>Click Item to Move</span></div>
            <div class="kit-transfer">
              <div class="kit-transfer-box" id="wkTransLeft"><small>可选权限</small>
                <button type="button" class="kit-transfer-item">✦ 主题编辑</button>
                <button type="button" class="kit-transfer-item">◈ 令牌导出</button>
                <button type="button" class="kit-transfer-item">❖ 成员管理</button>
              </div>
              <span style="font-family:var(--font-mono);color:var(--floris-fg-muted)">⇄</span>
              <div class="kit-transfer-box" id="wkTransRight"><small>已分配</small>
                <button type="button" class="kit-transfer-item">◎ 只读预览</button>
              </div>
            </div>
          </div>
          <div class="kit-card">
            <div class="kit-card-title"><strong>轮播 Carousel &amp; 手风琴</strong><span>Carousel / Accordion</span></div>
            <div class="kit-carousel">
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.22);color:inherit" id="wkCarPrev" type="button">‹</button>
              <div class="kit-carousel-slide"><strong id="wkCarTitle">Slide 1 · 27 Botanical Themes</strong></div>
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.22);color:inherit" id="wkCarNext" type="button">›</button>
            </div>
            <div class="kit-accordion-item open">
              <button class="kit-acc-head" type="button"><span>手风琴面板 A · 支持单开互斥</span><span>▾</span></button>
              <div class="kit-acc-body">全部样式直接绑定 --floris-* 语义令牌，明暗模式无缝切换。</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 7. Status & Captcha -->
      <div class="kit-panel" data-wk-panel="7">
        <div class="ui-panel-bar">
          <div><span class="badge badge-primary">07 · Status</span><strong>进度条、滑块安全验证与结果状态</strong></div>
          <button class="prompt-trigger-btn" data-kit-prompt="web-kit-7" type="button">✦ 复制此分类提示词</button>
        </div>
        <div class="kit-grid-2">
          <div class="kit-card">
            <div class="kit-card-title"><strong>滑块安全验证（拖到最右解锁）</strong><span>Slide Captcha</span></div>
            <div class="kit-captcha-track">
              <div class="kit-captcha-fill" id="wkCapFill"></div>
              <span id="wkCapText">向右拖动滑块完成验证 →</span>
              <input type="range" min="0" max="100" value="0" id="wkCapRange" class="kit-captcha-range" />
            </div>
          </div>
          <div class="kit-card">
            <div class="kit-card-title"><strong>动态任务进度条</strong><span>Progress</span></div>
            <div class="budget-track"><div class="budget-fill" id="wkProgFill" style="width:65%"></div></div>
            <div class="kit-row">
              <button class="btn btn-primary btn-sm" id="wkProgBtn" type="button">推进 +15%</button>
              <span class="mono-val" id="wkProgVal">65%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 8. Layout & 8 Interaction States -->
      <div class="kit-panel" data-wk-panel="8">
        <div class="ui-panel-bar">
          <div><span class="badge badge-primary">08 · States &amp; Layout</span><strong>组件 8 大核心交互状态矩阵</strong></div>
          <button class="prompt-trigger-btn" data-kit-prompt="web-kit-8" type="button">✦ 复制此分类提示词</button>
        </div>
        <div class="kit-states-grid">
          <div class="kit-state-chip">默认态 Default</div>
          <div class="kit-state-chip st-hover">悬停态 Hover</div>
          <div class="kit-state-chip st-active">点击态 Active</div>
          <div class="kit-state-chip st-disabled">禁用态 Disabled</div>
          <div class="kit-state-chip">加载态 Loading ◌</div>
          <div class="kit-state-chip st-error">错误态 Error</div>
          <div class="kit-state-chip st-selected">选中态 Selected</div>
          <div class="kit-state-chip st-focus">聚焦态 Focus</div>
        </div>
      </div>
    </div>
  `;

  // Wire Web Kit tabs
  mount.querySelectorAll('#webKitCatBar .kit-cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      mount.querySelectorAll('#webKitCatBar .kit-cat-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const id = btn.dataset.wk;
      mount.querySelectorAll('[data-wk-panel]').forEach((p) => p.classList.toggle('active', p.dataset.wkPanel === id));
    });
  });

  // Wire prompt buttons
  mount.querySelectorAll('[data-kit-prompt]').forEach((btn) => {
    btn.addEventListener('click', () => openPromptModal(btn.dataset.kitPrompt));
  });

  // Interactive demos inside Web Kit
  const emailIn = mount.querySelector('#wkEmailInput');
  const emailErr = mount.querySelector('#wkEmailErr');
  emailIn?.addEventListener('input', () => {
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailIn.value);
    emailIn.classList.toggle('is-error', !ok);
    if (emailErr) emailErr.textContent = ok ? '' : '请输入有效的邮箱格式（如 name@domain.com）';
  });

  const otps = [...mount.querySelectorAll('.kit-otp')];
  otps.forEach((inp, idx) => {
    inp.addEventListener('input', () => {
      if (inp.value && otps[idx + 1]) otps[idx + 1].focus();
    });
  });

  mount.querySelectorAll('#wkRate .kit-star').forEach((star) => {
    star.addEventListener('click', () => {
      const val = Number(star.dataset.star);
      mount.querySelectorAll('#wkRate .kit-star').forEach((s) => s.classList.toggle('is-on', Number(s.dataset.star) <= val));
      const lbl = mount.querySelector('#wkRateLabel');
      if (lbl) lbl.textContent = `${val}.0 / 5.0`;
    });
  });

  mount.querySelector('#wkUploadZone')?.addEventListener('click', () => showToast('✓ 已模拟选择文件：floris-tokens.json'));

  mount.querySelectorAll('#wkBtnGroup button').forEach((b) => {
    b.addEventListener('click', () => {
      mount.querySelectorAll('#wkBtnGroup button').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
    });
  });
  mount.querySelector('#wkBatchExport')?.addEventListener('click', () => showToast('✓ 已批量导出 3 项令牌'));
  mount.querySelector('#wkBatchDel')?.addEventListener('click', () => showToast('⚠ 已触发批量删除确认'));

  mount.querySelectorAll('#wkSteps .kit-step').forEach((step) => {
    step.addEventListener('click', () => {
      const cur = Number(step.dataset.step);
      mount.querySelectorAll('#wkSteps .kit-step').forEach((s) => {
        const n = Number(s.dataset.step);
        s.classList.toggle('is-done', n < cur);
        s.classList.toggle('is-active', n === cur);
      });
    });
  });

  mount.querySelectorAll('#wkPagination .kit-page-btn').forEach((pg) => {
    pg.addEventListener('click', () => {
      if (pg.dataset.pg === 'prev' || pg.dataset.pg === 'next') return;
      mount.querySelectorAll('#wkPagination .kit-page-btn').forEach((p) => p.classList.remove('active'));
      pg.classList.add('active');
    });
  });

  const pop = mount.querySelector('#wkPopover');
  mount.querySelector('#wkPopBtn')?.addEventListener('click', () => pop?.classList.toggle('open'));
  mount.querySelector('#wkPopCancel')?.addEventListener('click', () => pop?.classList.remove('open'));
  mount.querySelector('#wkPopOk')?.addEventListener('click', (e) => {
    pop?.classList.remove('open');
    showToast('✓ 已通过 Popconfirm 确认删除');
    spawnParticleBurst(e);
  });
  mount.querySelector('#wkToastBtn')?.addEventListener('click', (e) => {
    showToast('✦ 这是一条主题联动的 Toast 轻提示');
    spawnParticleBurst(e);
  });

  const tLeft = mount.querySelector('#wkTransLeft');
  const tRight = mount.querySelector('#wkTransRight');
  const bindTransfer = (box, other) => {
    box?.addEventListener('click', (e) => {
      const item = e.target.closest('.kit-transfer-item');
      if (item && other) other.appendChild(item);
    });
  };
  bindTransfer(tLeft, tRight);
  bindTransfer(tRight, tLeft);

  const slides = ['Slide 1 · 27 Botanical Themes', 'Slide 2 · 60fps Motion Primitives', 'Slide 3 · 1-Click AI Prompts'];
  let sIdx = 0;
  const setSlide = (d) => {
    sIdx = (sIdx + d + slides.length) % slides.length;
    const el = mount.querySelector('#wkCarTitle');
    if (el) el.textContent = slides[sIdx];
  };
  mount.querySelector('#wkCarPrev')?.addEventListener('click', () => setSlide(-1));
  mount.querySelector('#wkCarNext')?.addEventListener('click', () => setSlide(1));

  mount.querySelectorAll('.kit-acc-head').forEach((h) => {
    h.addEventListener('click', () => h.parentElement?.classList.toggle('open'));
  });

  const capRange = mount.querySelector('#wkCapRange');
  const capFill = mount.querySelector('#wkCapFill');
  const capText = mount.querySelector('#wkCapText');
  capRange?.addEventListener('input', (e) => {
    const v = Number(capRange.value);
    if (capFill) capFill.style.width = `${v}%`;
    if (v >= 95) {
      if (capText) capText.textContent = '✓ 安全验证通过！';
      spawnParticleBurst(e);
    } else if (capText) {
      capText.textContent = `拖动进度 ${v}% →`;
    }
  });

  let prog = 65;
  mount.querySelector('#wkProgBtn')?.addEventListener('click', () => {
    prog = prog >= 100 ? 20 : Math.min(100, prog + 15);
    if (mount.querySelector('#wkProgFill')) mount.querySelector('#wkProgFill').style.width = `${prog}%`;
    if (mount.querySelector('#wkProgVal')) mount.querySelector('#wkProgVal').textContent = `${prog}%`;
  });
}

function renderMobileKit({ showToast, spawnParticleBurst, openPromptModal }) {
  const mount = document.getElementById('mobileKitMount');
  if (!mount) return;

  mount.innerHTML = `
    <div class="mobile-kit-divider">
      <div class="mobile-gallery-head">
        <div>
          <span class="section-kicker">MOBILE INTERACTIVE COMPONENT KIT · 7 CATEGORIES IN REAL PHONES</span>
          <h3>移动端 7 大交互组件手机实机百科（每台手机专精一类交互 + 一键提示词）</h3>
        </div>
        <span class="badge badge-primary">触控 · 底部弹层 · 左滑手势 · 44pt 安全区</span>
      </div>

      <div class="mobile-phones-grid">
        <!-- Mobile Cat 1: Navigation & Steps -->
        <div class="phone-showcase-card spotlight-card">
          <div class="phone-card-head">
            <div><span class="badge badge-primary">01 · 导航切换</span><h4>NavBar · 步骤条 · TabBar</h4></div>
            <button class="prompt-trigger-btn" data-kit-prompt="mob-kit-1" type="button">✦ 提示词</button>
          </div>
          <div class="mini-phone-shell"><div class="mini-phone-screen">
            <div class="mp-status"><span>9:41</span><span class="mp-island"></span><span>5G</span></div>
            <div class="mp-body">
              <div class="mp-shop-row"><span>‹ 返回</span><strong>订单确认</strong><span>⋯</span></div>
              <div class="mp-days" id="mkNavTabs">
                <button type="button" class="active">首页</button><button type="button">分类</button><button type="button">消息</button><button type="button">我的</button>
              </div>
              <div class="kit-timeline">
                <div class="kit-tl-item"><strong>1. 提交订单</strong><span>已完成</span></div>
                <div class="kit-tl-item"><strong>2. 支付校验</strong><span>进行中</span></div>
              </div>
              <div class="mp-mini-nav"><span class="is-act">⌂</span><span>⊞</span><span>💬</span><span>☺</span></div>
            </div>
            <div class="mp-home-bar"></div>
          </div></div>
        </div>

        <!-- Mobile Cat 2: Input & Wheel Picker -->
        <div class="phone-showcase-card spotlight-card">
          <div class="phone-card-head">
            <div><span class="badge badge-accent">02 · 输入表单</span><h4>底部滚轮 Picker · 搜索</h4></div>
            <button class="prompt-trigger-btn" data-kit-prompt="mob-kit-2" type="button">✦ 提示词</button>
          </div>
          <div class="mini-phone-shell"><div class="mini-phone-screen">
            <div class="mp-status"><span>9:41</span><span class="mp-island"></span><span>5G</span></div>
            <div class="mp-body">
              <input class="kit-input" placeholder="⌕ 搜索联想（热门：液态玻璃）" style="padding:0.42rem 0.65rem;font-size:0.72rem" />
              <div class="mp-wheel-picker" id="mkWheel">
                <button type="button" class="mp-wheel-item">上海市 · 静安区</button>
                <button type="button" class="mp-wheel-item active">杭州市 · 西湖区</button>
                <button type="button" class="mp-wheel-item">深圳市 · 南山区</button>
              </div>
              <div class="mp-shop-row" style="font-size:0.72rem"><span>当前选中</span><strong id="mkWheelVal">杭州市 · 西湖区</strong></div>
              <button class="mp-buy-btn" id="mkFormOk" type="button">确认选择 ✓</button>
            </div>
            <div class="mp-home-bar"></div>
          </div></div>
        </div>

        <!-- Mobile Cat 3: Sticky Action Bar & FAB -->
        <div class="phone-showcase-card spotlight-card">
          <div class="phone-card-head">
            <div><span class="badge badge-secondary">03 · 按钮操作</span><h4>底部操作栏 · 悬浮 FAB</h4></div>
            <button class="prompt-trigger-btn" data-kit-prompt="mob-kit-3" type="button">✦ 提示词</button>
          </div>
          <div class="mini-phone-shell"><div class="mini-phone-screen">
            <div class="mp-status"><span>9:41</span><span class="mp-island"></span><span>5G</span></div>
            <div class="mp-body">
              <div class="mp-days" id="mkSeg"><button type="button" class="active">全部</button><button type="button">待付</button><button type="button">已完</button><button type="button">售后</button></div>
              <div class="mp-safe-box" style="margin:auto 0">单手拇指热区优先布局<br/>所有操作按钮 ≥ 44×44pt</div>
              <div class="mp-shop-footer">
                <button class="mp-wact" style="padding:0.46rem 0.7rem" type="button">收藏 ♡</button>
                <button class="mp-buy-btn burst-btn" id="mkStickyBuy" type="button">立即结算 · ¥299</button>
              </div>
            </div>
            <div class="mp-home-bar"></div>
          </div></div>
        </div>

        <!-- Mobile Cat 4: ActionSheet & BottomSheet -->
        <div class="phone-showcase-card spotlight-card">
          <div class="phone-card-head">
            <div><span class="badge badge-primary">04 · 弹层反馈</span><h4>ActionSheet · 底部弹窗</h4></div>
            <button class="prompt-trigger-btn" data-kit-prompt="mob-kit-4" type="button">✦ 提示词</button>
          </div>
          <div class="mini-phone-shell"><div class="mini-phone-screen">
            <div class="mp-status"><span>9:41</span><span class="mp-island"></span><span>5G</span></div>
            <div class="mp-body">
              <div class="mp-safe-box">点击下方按钮体验手机内原生<br/>ActionSheet 上滑动作面板</div>
              <button class="mp-buy-btn" id="mkOpenSheet" type="button">打开 ActionSheet ⬆</button>
              <button class="mp-wact" id="mkMiniToast" type="button">触发轻量 Toast 提示</button>
            </div>
            <div class="mp-sheet-mini" id="mkActionSheet">
              <strong style="font-size:0.78rem;text-align:center">选择操作</strong>
              <button class="mp-wact" type="button">📷 拍照上传</button>
              <button class="mp-wact" type="button">🖼 从相册选择</button>
              <button class="mp-buy-btn" id="mkCloseSheet" type="button">取消</button>
            </div>
            <div class="mp-home-bar"></div>
          </div></div>
        </div>

        <!-- Mobile Cat 5: Cell, Grid & Swiper -->
        <div class="phone-showcase-card spotlight-card">
          <div class="phone-card-head">
            <div><span class="badge badge-accent">05 · 列表宫格</span><h4>金刚区宫格 · Cell 列表</h4></div>
            <button class="prompt-trigger-btn" data-kit-prompt="mob-kit-5" type="button">✦ 提示词</button>
          </div>
          <div class="mini-phone-shell"><div class="mini-phone-screen">
            <div class="mp-status"><span>9:41</span><span class="mp-island"></span><span>5G</span></div>
            <div class="mp-body">
              <div class="mp-days">
                <button type="button" class="active">✦ 精选</button><button type="button">◈ 榜单</button><button type="button">❖ 会员</button><button type="button">◎ 附近</button>
              </div>
              <div class="mp-tx-mini">
                <div><span>🔔 系统通知</span><strong>3 未读 ›</strong></div>
                <div><span>📦 物流动态</span><strong>派送中 ›</strong></div>
                <div><span>🎨 主题皮肤</span><strong>27 套 ›</strong></div>
              </div>
              <div class="mp-safe-box">宫格入口 + Cell 列表 + 徽章</div>
            </div>
            <div class="mp-home-bar"></div>
          </div></div>
        </div>

        <!-- Mobile Cat 6: Gestures (Swipe-Delete & Pull-Refresh) -->
        <div class="phone-showcase-card spotlight-card">
          <div class="phone-card-head">
            <div><span class="badge badge-secondary">06 · 手势交互</span><h4>左滑删除 · 下拉刷新</h4></div>
            <button class="prompt-trigger-btn" data-kit-prompt="mob-kit-6" type="button">✦ 提示词</button>
          </div>
          <div class="mini-phone-shell"><div class="mini-phone-screen">
            <div class="mp-status"><span>9:41</span><span class="mp-island"></span><span>5G</span></div>
            <div class="mp-body">
              <button class="mp-wact" id="mkPullRefresh" type="button">↓ 点击模拟下拉刷新</button>
              <div class="mp-swipe-row is-swiped" id="mkSwipe1">
                <div class="mp-swipe-front"><span>💬 设计评审提醒（点我切换左滑）</span><span>‹</span></div>
                <button class="mp-swipe-del" type="button">删除</button>
              </div>
              <div class="mp-swipe-row" id="mkSwipe2">
                <div class="mp-swipe-front"><span>📦 订单 #4092（点我左滑）</span><span>‹</span></div>
                <button class="mp-swipe-del" type="button">删除</button>
              </div>
              <div class="mp-safe-box">支持左滑操作 · 长按菜单 · 下拉刷新</div>
            </div>
            <div class="mp-home-bar"></div>
          </div></div>
        </div>

        <!-- Mobile Cat 7: Safe Area, 44pt & Offline -->
        <div class="phone-showcase-card spotlight-card">
          <div class="phone-card-head">
            <div><span class="badge badge-soft">07 · 专属适配</span><h4>安全区 · 44pt · 弱网提示</h4></div>
            <button class="prompt-trigger-btn" data-kit-prompt="mob-kit-7" type="button">✦ 提示词</button>
          </div>
          <div class="mini-phone-shell"><div class="mini-phone-screen">
            <div class="mp-status"><span>9:41</span><span class="mp-island"></span><span>离线</span></div>
            <div class="mp-body">
              <div class="mp-safe-box">↑ Safe Area Top (刘海/灵动岛安全区)</div>
              <div class="mp-tx-mini">
                <div style="border-color:var(--floris-warning)"><span>⚠ 当前网络较弱</span><strong id="mkRetryBtn" style="cursor:pointer;color:var(--floris-primary)">重试 ↻</strong></div>
              </div>
              <div class="mp-safe-box">↓ Safe Area Bottom (≥44×44pt 触控热区)</div>
            </div>
            <div class="mp-home-bar"></div>
          </div></div>
        </div>
      </div>
    </div>
  `;

  mount.querySelectorAll('[data-kit-prompt]').forEach((btn) => {
    btn.addEventListener('click', () => openPromptModal(btn.dataset.kitPrompt));
  });

  // Mobile Kit interactive wiring
  mount.querySelectorAll('#mkWheel .mp-wheel-item').forEach((item) => {
    item.addEventListener('click', () => {
      mount.querySelectorAll('#mkWheel .mp-wheel-item').forEach((x) => x.classList.remove('active'));
      item.classList.add('active');
      if (mount.querySelector('#mkWheelVal')) mount.querySelector('#mkWheelVal').textContent = item.textContent;
    });
  });
  mount.querySelector('#mkFormOk')?.addEventListener('click', () => showToast('✓ 已通过移动端滚轮 Picker 确认地址'));
  mount.querySelector('#mkStickyBuy')?.addEventListener('click', (e) => {
    showToast('✓ 移动端底部操作栏触发结算');
    spawnParticleBurst(e);
  });

  const sheet = mount.querySelector('#mkActionSheet');
  mount.querySelector('#mkOpenSheet')?.addEventListener('click', () => sheet?.classList.add('open'));
  mount.querySelector('#mkCloseSheet')?.addEventListener('click', () => sheet?.classList.remove('open'));
  mount.querySelector('#mkMiniToast')?.addEventListener('click', () => showToast('📱 移动端轻量 Toast 提示'));

  mount.querySelector('#mkPullRefresh')?.addEventListener('click', (e) => {
    const b = e.currentTarget;
    b.textContent = '◌ 正在刷新列表...';
    setTimeout(() => {
      b.textContent = '✓ 刷新成功 · 刚刚更新';
      setTimeout(() => { b.textContent = '↓ 点击模拟下拉刷新'; }, 1400);
    }, 550);
  });

  mount.querySelectorAll('.mp-swipe-front').forEach((front) => {
    front.addEventListener('click', () => front.parentElement?.classList.toggle('is-swiped'));
  });
  mount.querySelectorAll('.mp-swipe-del').forEach((del) => {
    del.addEventListener('click', () => {
      del.parentElement?.classList.remove('is-swiped');
      showToast('🗑 已触发左滑删除操作');
    });
  });
  mount.querySelector('#mkRetryBtn')?.addEventListener('click', () => showToast('↻ 弱网重连成功！'));
}
