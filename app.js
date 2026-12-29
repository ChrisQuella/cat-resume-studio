(() => {
  'use strict';

  const STORAGE_KEY = 'cat-resume-studio:v1';
  const MAX_AVATAR_BYTES = 1024 * 1024;

  const THEMES = [
    { id: 'cream', name: '奶油橘', color: '#C5784F' },
    { id: 'matcha', name: '抹茶奶猫', color: '#657F62' },
    { id: 'ragdoll', name: '布偶粉', color: '#B97581' },
    { id: 'tuxedo', name: '奶牛墨', color: '#4B5B67' }
  ];

  const TEMPLATES = [
    { id: 'minimal', name: '极简白猫', hint: '纯文字单栏，适合正式投递' },
    { id: 'classic', name: '经典分栏', hint: '左侧信息栏，右侧经历主栏' },
    { id: 'modern', name: '清爽时间线', hint: '时间左列，主色细线点缀' },
    { id: 'compact', name: '一页紧凑', hint: '小字号高信息密度' }
  ];

  const SECTION_TYPES = {
    education: {
      label: '教育经历', en: 'EDUCATION',
      fields: [
        { key: 'primary', label: '学校名称', placeholder: '例如：喵星大学' },
        { key: 'secondary', label: '专业 / 学历', placeholder: '例如：计算机科学 · 本科' },
        { key: 'period', label: '起止时间', placeholder: '例如：2018.09 - 2022.06' },
        { key: 'meta', label: '荣誉 / 成绩', placeholder: '例如：GPA 3.8 / 专业前 10%' },
        { key: 'detail', label: '补充说明', type: 'textarea', placeholder: '主修课程、研究方向、在校经历等' }
      ]
    },
    experience: {
      label: '工作经历', en: 'EXPERIENCE',
      fields: [
        { key: 'primary', label: '公司名称', placeholder: '例如：鱼干科技有限公司' },
        { key: 'secondary', label: '职位名称', placeholder: '例如：前端工程师' },
        { key: 'period', label: '起止时间', placeholder: '例如：2022.07 - 至今' },
        { key: 'meta', label: '工作地点', placeholder: '例如：上海' },
        { key: 'bullets', label: '工作成果（每行一条）', type: 'textarea', placeholder: '用动词 + 量化结果描述，例如：重构组件库，首屏加载耗时降低 40%' }
      ]
    },
    projects: {
      label: '项目经历', en: 'PROJECTS',
      fields: [
        { key: 'primary', label: '项目名称', placeholder: '例如：猫猫在线简历' },
        { key: 'secondary', label: '担任角色', placeholder: '例如：独立开发 / 负责人' },
        { key: 'period', label: '起止时间', placeholder: '例如：2025.03 - 2025.06' },
        { key: 'meta', label: '技术栈 / 关键词', placeholder: '例如：TypeScript, React, Node.js' },
        { key: 'bullets', label: '项目亮点（每行一条）', type: 'textarea', placeholder: '描述你解决的问题与最终成效' }
      ]
    },
    skills: {
      label: '专业技能', en: 'SKILLS',
      fields: [
        { key: 'primary', label: '技能分类', placeholder: '例如：前端开发' },
        { key: 'detail', label: '具体技能（逗号或换行分隔）', type: 'textarea', placeholder: 'JavaScript, TypeScript, React, CSS, Vite' }
      ]
    },
    awards: {
      label: '荣誉证书', en: 'AWARDS',
      fields: [
        { key: 'primary', label: '奖项 / 证书名称', placeholder: '例如：全国大学生程序设计竞赛银奖' },
        { key: 'secondary', label: '颁发机构', placeholder: '例如：中国计算机学会' },
        { key: 'period', label: '获得时间', placeholder: '例如：2021.11' },
        { key: 'detail', label: '备注说明', type: 'textarea', placeholder: '奖项级别、名次或证书编号等' }
      ]
    },
    custom: {
      label: '自定义模块', en: 'MORE',
      fields: [
        { key: 'primary', label: '条目标题' },
        { key: 'secondary', label: '副标题' },
        { key: 'period', label: '时间 / 标签' },
        { key: 'meta', label: '补充信息' },
        { key: 'detail', label: '详细描述', type: 'textarea' }
      ]
    }
  };

  const AVATARS = {
    orange: { bg: '#FBF0E4', base: '#E9AA6E', ear: '#D68E52', mark: '#C97B43', cheek: '#F3BFA0', eye: '#3D332C' },
    tuxedo: { bg: '#EDF1F3', base: '#4B545B', ear: '#3B434A', mark: '#F6F7F7', cheek: '#F6F7F7', eye: '#E5C06E' },
    calico: { bg: '#FAF3EB', base: '#F7F1E8', ear: '#E3A16A', mark: '#4B4039', cheek: '#F2C5B4', eye: '#3D332C' },
    ragdoll: { bg: '#F9EFF1', base: '#F3EAE3', ear: '#B79B90', mark: '#9C8378', cheek: '#E7B9B8', eye: '#5A8DB4' }
  };

  const DEMO = {
    version: 1,
    template: 'minimal',
    theme: 'cream',
    profile: {
      name: '林小喵',
      title: '高级前端工程师 · 求职意向：前端开发',
      phone: '138-0000-1234',
      email: 'linxiaomiao@example.com',
      city: '上海',
      website: 'github.com/linxiaomiao',
      summary: '5 年前端研发经验，专注 Web 性能优化与组件工程化。擅长把复杂业务拆成清晰可维护的模块，喜欢用数据验证每一次改动。业余时间维护开源工具，也爱给流浪猫拍照。',
      avatar: { type: 'preset', value: 'orange' }
    },
    sections: [
      {
        id: 'sec_edu', type: 'education', title: '教育经历', en: 'EDUCATION', visible: true,
        items: [{ id: 'it_edu1', primary: '喵星大学', secondary: '软件工程 · 本科', period: '2015.09 - 2019.06', meta: 'GPA 3.8 / 专业前 10%', detail: '主修数据结构、操作系统、计算机网络；校级优秀毕业生。', bullets: [] }]
      },
      {
        id: 'sec_exp', type: 'experience', title: '工作经历', en: 'EXPERIENCE', visible: true,
        items: [
          {
            id: 'it_exp1', primary: '鱼干科技有限公司', secondary: '高级前端工程师', period: '2022.03 - 至今', meta: '上海', detail: '',
            bullets: ['负责核心工作台前端架构，沉淀 40+ 业务组件，需求平均交付周期缩短 30%', '主导首屏性能优化，LCP 从 3.4s 降至 1.6s，移动端跳出率下降 18%', '搭建前端监控与灰度体系，线上故障平均定位时间从 2h 降至 20min']
          },
          {
            id: 'it_exp2', primary: '毛线球网络科技', secondary: '前端工程师', period: '2019.07 - 2022.02', meta: '杭州', detail: '',
            bullets: ['独立负责 SaaS 后台从 0 到 1 的前端建设，支撑 200+ 企业客户', '推动 TypeScript 与自动化测试落地，核心模块单测覆盖率达 82%']
          }
        ]
      },
      {
        id: 'sec_proj', type: 'projects', title: '项目经历', en: 'PROJECTS', visible: true,
        items: [{
          id: 'it_proj1', primary: '猫猫在线简历编辑器', secondary: '发起人 / 全栈开发', period: '2025.04 - 2025.07', meta: '原生 JavaScript, CSS, LocalStorage',
          detail: '',
          bullets: ['设计结构化简历数据模型，支持实时预览、模块排序与本地自动保存', '针对 A4 打印单独优化排版，实现一键导出 PDF，兼容主流浏览器']
        }]
      },
      {
        id: 'sec_skill', type: 'skills', title: '专业技能', en: 'SKILLS', visible: true,
        items: [
          { id: 'it_sk1', primary: '核心技术', secondary: '', period: '', meta: '', detail: 'JavaScript, TypeScript, HTML5, CSS3, React, Vue 3, Node.js', bullets: [] },
          { id: 'it_sk2', primary: '工程与协作', secondary: '', period: '', meta: '', detail: 'Vite, Webpack, Git, CI/CD, Jest, Figma, RESTful API', bullets: [] }
        ]
      },
      {
        id: 'sec_award', type: 'awards', title: '荣誉证书', en: 'AWARDS', visible: true,
        items: [{ id: 'it_aw1', primary: '年度技术贡献奖', secondary: '鱼干科技有限公司', period: '2024.12', meta: '', detail: '因组件库与性能优化项目获得公司年度技术奖。', bullets: [] }]
      }
    ]
  };

  // ---------- helpers ----------
  const $ = (sel) => document.querySelector(sel);
  const uid = (prefix) => prefix + '_' + Math.random().toString(36).slice(2, 9);
  const clone = (v) => JSON.parse(JSON.stringify(v));
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = (id, cls = 'icon') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;

  function emptyItem() {
    return { id: uid('it'), primary: '', secondary: '', period: '', meta: '', detail: '', bullets: [] };
  }

  function normalize(raw) {
    const base = clone(DEMO);
    if (!raw || typeof raw !== 'object') return base;
    const profile = raw.profile && typeof raw.profile === 'object' ? raw.profile : {};
    base.profile = {
      name: String(profile.name || ''),
      title: String(profile.title || ''),
      phone: String(profile.phone || ''),
      email: String(profile.email || ''),
      city: String(profile.city || ''),
      website: String(profile.website || ''),
      summary: String(profile.summary || ''),
      avatar: profile.avatar && typeof profile.avatar === 'object' ? {
        type: profile.avatar.type === 'upload' && typeof profile.avatar.value === 'string' && profile.avatar.value.startsWith('data:image/') ? 'upload' : 'preset',
        value: typeof profile.avatar.value === 'string' ? profile.avatar.value : 'orange'
      } : { type: 'preset', value: 'orange' }
    };
    if (AVATARS[base.profile.avatar.value] === undefined && base.profile.avatar.type === 'preset') base.profile.avatar.value = 'orange';
    base.theme = THEMES.some(t => t.id === raw.theme) ? raw.theme : 'cream';
    base.template = TEMPLATES.some(t => t.id === raw.template) ? raw.template : 'minimal';
    if (Array.isArray(raw.sections)) {
      base.sections = raw.sections.filter(s => s && typeof s === 'object' && SECTION_TYPES[s.type]).map(s => ({
        id: typeof s.id === 'string' && s.id ? s.id : uid('sec'),
        type: s.type,
        title: String(s.title || SECTION_TYPES[s.type].label),
        en: String(s.en || SECTION_TYPES[s.type].en),
        visible: s.visible !== false,
        items: Array.isArray(s.items) ? s.items.map(it => ({
          id: typeof it?.id === 'string' && it.id ? it.id : uid('it'),
          primary: String(it?.primary || ''),
          secondary: String(it?.secondary || ''),
          period: String(it?.period || ''),
          meta: String(it?.meta || ''),
          detail: String(it?.detail || ''),
          bullets: Array.isArray(it?.bullets) ? it.bullets.map(String) : []
        })) : []
      }));
    }
    return base;
  }

  function catSvg(key) {
    const c = AVATARS[key] || AVATARS.orange;
    const isTuxedo = key === 'tuxedo';
    const isCalico = key === 'calico';
    const patch = isTuxedo
      ? `<path d="M28 46c0 18 10 32 22 32s22-14 22-32c-7 4-14 2-22-2-8 4-15 6-22 2Z" fill="${c.mark}"/><ellipse cx="50" cy="63" rx="8" ry="6" fill="${c.mark}"/>`
      : isCalico
        ? `<path d="M22 42c6-10 14-12 20-13-3 9-9 15-20 13Z" fill="${c.mark}"/><path d="M62 30c8 2 13 8 15 16-8-1-13-5-15-16Z" fill="${c.ear}"/>`
        : `<path d="M43 30c-2 8-2 12 0 16M50 29v16M57 30c2 8 2 12 0 16" stroke="${c.mark}" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.55"/>`;
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="猫咪头像">
      <rect width="100" height="100" fill="${c.bg}"/>
      <path d="M20 44 17 16l22 13c7-2 15-2 22 0l22-13-3 28" fill="${c.ear}"/>
      <path d="M24 38 23 23l13 8M76 38l1-15-13 8" fill="${c.cheek}"/>
      <ellipse cx="50" cy="58" rx="34" ry="31" fill="${c.base}"/>
      ${patch}
      <ellipse cx="32" cy="68" rx="7" ry="4" fill="${c.cheek}" opacity="0.65"/>
      <ellipse cx="68" cy="68" rx="7" ry="4" fill="${c.cheek}" opacity="0.65"/>
      <circle cx="38" cy="55" r="3.4" fill="${c.eye}"/>
      <circle cx="62" cy="55" r="3.4" fill="${c.eye}"/>
      <circle cx="39.2" cy="53.8" r="1.1" fill="#fff"/>
      <circle cx="63.2" cy="53.8" r="1.1" fill="#fff"/>
      <path d="m46.5 63 3.5 3 3.5-3Z" fill="#D98A84"/>
      <path d="M50 66c0 3-2.5 5-5 3M50 66c0 3 2.5 5 5 3" stroke="${c.eye}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M18 62h12M19 68h11M82 62H70M81 68H70" stroke="${c.eye}" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/>
    </svg>`;
  }

  function avatarHtml(avatar) {
    if (avatar.type === 'upload' && avatar.value) return `<img src="${esc(avatar.value)}" alt="个人头像">`;
    return catSvg(avatar.value);
  }

  function toast(msg, isError = false) {
    const host = $('#toastHost');
    const el = document.createElement('div');
    el.className = 'toast' + (isError ? ' error' : '');
    el.innerHTML = icon(isError ? 'i-close' : 'i-check') + `<span>${esc(msg)}</span>`;
    host.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  // ---------- state ----------
  let state;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    state = normalize(saved ? JSON.parse(saved) : null);
  } catch (err) {
    state = clone(DEMO);
  }
  let activeTab = state.profile ? 'profile' : (state.sections[0]?.id || 'profile');
  let zoom = 1;
  let userZoomed = false;
  let saveTimer = null;

  function save() {
    clearTimeout(saveTimer);
    $('#saveStatus').textContent = '保存中...';
    saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        const d = new Date();
        $('#saveStatus').textContent = `已保存 ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      } catch (err) {
        $('#saveStatus').textContent = '保存失败';
        toast('本地存储空间不足，请尝试使用较小的头像图片', true);
      }
    }, 300);
  }

  function getSection(id) { return state.sections.find(s => s.id === id); }

  // ---------- render: chrome ----------
  function renderTemplatePills() {
    $('#templatePills').innerHTML = TEMPLATES.map(t =>
      `<button type="button" class="template-pill ${state.template === t.id ? 'active' : ''}" data-template-id="${t.id}" title="${t.hint}">${t.name}</button>`
    ).join('');
  }

  function renderThemeDots() {
    $('#themeDots').innerHTML = THEMES.map(t =>
      `<button type="button" class="theme-dot ${state.theme === t.id ? 'active' : ''}" data-theme="${t.id}" title="${t.name}" aria-label="${t.name}" style="--dot:${t.color}"></button>`
    ).join('');
  }

  function renderTabs() {
    const tabs = [{ id: 'profile', label: '基本信息' }, ...state.sections.map(s => ({ id: s.id, label: s.title, hidden: !s.visible }))];
    $('#sectionTabs').innerHTML = tabs.map(t =>
      `<button type="button" class="tab ${activeTab === t.id ? 'active' : ''} ${t.hidden ? 'hidden-sec' : ''}" data-tab="${esc(t.id)}">${esc(t.label)}</button>`
    ).join('');
  }

  function renderModulePanel() {
    $('#sectionOrderList').innerHTML = state.sections.map((s, i) => `
      <div class="order-row ${s.visible ? '' : 'is-hidden'}" data-order="${esc(s.id)}">
        <span class="order-name">${esc(s.title)}</span>
        <label class="toggle" title="显示或隐藏该模块">
          <input type="checkbox" data-action="toggle-section" data-id="${esc(s.id)}" ${s.visible ? 'checked' : ''}>
          <span></span>
        </label>
        <button type="button" class="btn-icon" data-action="move-section" data-id="${esc(s.id)}" data-dir="-1" ${i === 0 ? 'disabled' : ''} title="上移">${icon('i-up')}</button>
        <button type="button" class="btn-icon" data-action="move-section" data-id="${esc(s.id)}" data-dir="1" ${i === state.sections.length - 1 ? 'disabled' : ''} title="下移">${icon('i-down')}</button>
        <button type="button" class="btn-icon danger" data-action="delete-section" data-id="${esc(s.id)}" title="删除模块">${icon('i-trash')}</button>
      </div>`).join('');
  }

  // ---------- render: editor ----------
  function fieldHtml(f, value, scope, itemId) {
    const attrs = `data-scope="${esc(scope)}"${itemId ? ` data-item="${esc(itemId)}"` : ''} data-field="${f.key}"`;
    const id = `f_${scope}_${itemId || 'base'}_${f.key}`;
    const label = `<label for="${id}">${esc(f.label)}</label>`;
    let control;
    if (f.type === 'textarea') {
      control = `<textarea id="${id}" ${attrs} placeholder="${esc(f.placeholder || '')}">${esc(value)}</textarea>`;
    } else {
      control = `<input id="${id}" type="text" ${attrs} value="${esc(value)}" placeholder="${esc(f.placeholder || '')}">`;
    }
    return `<div class="field ${f.full ? 'full' : ''}">${label}${control}</div>`;
  }

  function renderProfileEditor() {
    const p = state.profile;
    const presetBtns = Object.keys(AVATARS).map(key =>
      `<button type="button" class="avatar-preset ${p.avatar.type === 'preset' && p.avatar.value === key ? 'active' : ''}" data-action="preset-avatar" data-value="${key}" title="猫咪头像：${key}">${catSvg(key)}</button>`
    ).join('');
    return `
      <div class="avatar-block">
        <div class="avatar-preview" id="avatarPreview">${avatarHtml(p.avatar)}</div>
        <div class="avatar-controls">
          <div class="avatar-presets">${presetBtns}</div>
          <label class="avatar-upload-label">${icon('i-upload')}上传自定义头像<input type="file" id="avatarFile" accept="image/png,image/jpeg,image/webp,image/gif" hidden></label>
        </div>
      </div>
      <div class="field-grid">
        ${fieldHtml({ key: 'name', label: '姓名', placeholder: '你的名字' }, p.name, 'profile')}
        ${fieldHtml({ key: 'title', label: '求职意向 / 头衔', placeholder: '例如：高级前端工程师' }, p.title, 'profile')}
        ${fieldHtml({ key: 'phone', label: '联系电话', placeholder: '138-0000-0000' }, p.phone, 'profile')}
        ${fieldHtml({ key: 'email', label: '电子邮箱', placeholder: 'name@example.com' }, p.email, 'profile')}
        ${fieldHtml({ key: 'city', label: '所在城市', placeholder: '例如：上海' }, p.city, 'profile')}
        ${fieldHtml({ key: 'website', label: '个人主页 / GitHub', placeholder: 'github.com/username' }, p.website, 'profile')}
        ${fieldHtml({ key: 'summary', label: '个人简介', type: 'textarea', full: true, placeholder: '用 2-3 句话概括你的经验、专长与亮点' }, p.summary, 'profile')}
      </div>`;
  }

  function renderSectionEditor(sec) {
    const cfg = SECTION_TYPES[sec.type];
    const isCustom = sec.type === 'custom';
    const titleField = isCustom ? `
      <div class="field" style="margin-bottom:14px">
        <label for="secTitleInput">模块显示名称</label>
        <input id="secTitleInput" type="text" data-scope="${esc(sec.id)}" data-field="title" value="${esc(sec.title)}" placeholder="例如：自我评价 /  Publications">
      </div>` : '';
    const cards = sec.items.map((it, idx) => {
      const fields = cfg.fields.map(f => {
        const val = f.key === 'bullets' ? (it.bullets || []).join('\n') : (it[f.key] || '');
        return fieldHtml(f, val, sec.id, it.id);
      }).join('');
      return `
        <div class="item-card" data-card="${esc(it.id)}">
          <div class="item-card-head">
            <div class="item-index">${icon('i-paw', 'icon paw')}<span>#${idx + 1}</span><span class="item-title">${esc(it.primary || '未命名条目')}</span></div>
            <div class="item-actions">
              <button type="button" class="btn-icon" data-action="move-item" data-section="${esc(sec.id)}" data-id="${esc(it.id)}" data-dir="-1" ${idx === 0 ? 'disabled' : ''} title="上移">${icon('i-up')}</button>
              <button type="button" class="btn-icon" data-action="move-item" data-section="${esc(sec.id)}" data-id="${esc(it.id)}" data-dir="1" ${idx === sec.items.length - 1 ? 'disabled' : ''} title="下移">${icon('i-down')}</button>
              <button type="button" class="btn-icon danger" data-action="delete-item" data-section="${esc(sec.id)}" data-id="${esc(it.id)}" title="删除条目">${icon('i-trash')}</button>
            </div>
          </div>
          <div class="item-card-body"><div class="field-grid">${fields}</div></div>
        </div>`;
    }).join('');
    return `${titleField}
      <div class="items-head"><h3>${esc(sec.title)}</h3><span>${sec.items.length} 条记录</span></div>
      ${cards || `<div class="empty-state">${icon('i-paw')}<p>还没有内容，添加第一条${esc(sec.title)}吧</p></div>`}
      <button type="button" class="add-btn" data-action="add-item" data-section="${esc(sec.id)}">${icon('i-plus')}添加${esc(sec.title)}</button>`;
  }

  function renderEditor() {
    if (activeTab === 'profile') {
      $('#editorBody').innerHTML = renderProfileEditor();
    } else {
      const sec = getSection(activeTab);
      if (!sec) { activeTab = 'profile'; renderTabs(); renderEditor(); return; }
      $('#editorBody').innerHTML = renderSectionEditor(sec);
    }
    renderTabs();
    renderModulePanel();
  }

  // ---------- render: preview ----------
  function linesToBullets(arr) {
    return (arr || []).map(s => String(s).trim()).filter(Boolean);
  }

  function splitSkills(text) {
    return String(text || '').split(/[,，、\n]+/).map(s => s.trim()).filter(Boolean);
  }

  function contactsHtml(p, asColumn) {
    const items = [p.phone, p.email, p.city, p.website].filter(v => String(v).trim());
    if (!items.length) return '';
    const sep = asColumn ? '' : '<span class="sep">·</span>';
    return `<div class="r-contacts">${items.map(v => `<span>${esc(v)}</span>`).join(sep)}</div>`;
  }

  function sectionHtml(sec) {
    return `<section class="r-section">
      <div class="r-section-head">${icon('i-paw', 'icon paw')}<h3>${esc(sec.title)}</h3><span class="line"></span><span class="en">${esc(sec.en || SECTION_TYPES[sec.type].en)}</span></div>
      ${sec.items.map(it => renderEntry(sec, it)).join('')}
    </section>`;
  }

  function renderEntry(sec, it) {
    if (sec.type === 'skills') {
      const skills = splitSkills(it.detail);
      const plain = state.template === 'minimal' || state.template === 'compact';
      const body = plain
        ? `<div class="r-skills-plain">${skills.map(s => esc(s)).join(' · ') || '<span class="r-meta">待填写技能</span>'}</div>`
        : `<div class="r-skills">${skills.map(s => `<span class="r-skill-chip">${esc(s)}</span>`).join('') || '<span class="r-meta">待填写技能</span>'}</div>`;
      return `<div class="r-entry"><div class="r-period">${esc(it.primary)}</div><div class="r-main">${body}</div></div>`;
    }
    const bullets = linesToBullets(it.bullets);
    const bulletHtml = bullets.length ? `<ul class="r-bullets">${bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : '';
    return `<div class="r-entry">
      <div class="r-period">${esc(it.period)}</div>
      <div class="r-main">
        <div class="r-row">
          <span class="r-primary">${esc(it.primary)}</span>
          ${it.secondary ? `<span class="r-secondary">${esc(it.secondary)}</span>` : ''}
        </div>
        ${it.meta ? `<div class="r-meta">${esc(it.meta)}</div>` : ''}
        ${it.detail ? `<p class="r-detail">${esc(it.detail)}</p>` : ''}
        ${bulletHtml}
      </div>
    </div>`;
  }

  function renderPreview() {
    const p = state.profile;
    const summary = p.summary ? `<div class="r-summary">${esc(p.summary)}</div>` : '';
    const visible = state.sections.filter(s => s.visible && s.items.length);
    const empty = `<div class="r-empty">${icon('i-paw')}<p>填写左侧信息，简历将在这里实时呈现</p></div>`;
    const paper = $('#paper');
    paper.dataset.theme = state.theme;
    paper.dataset.template = state.template;

    if (state.template === 'classic') {
      const leftTypes = new Set(['skills', 'education', 'awards']);
      const left = visible.filter(s => leftTypes.has(s.type));
      const right = visible.filter(s => !leftTypes.has(s.type));
      paper.innerHTML = `
        <div class="r-columns">
          <aside class="r-aside">
            <div class="r-avatar">${avatarHtml(p.avatar)}</div>
            ${contactsHtml(p, true)}
            ${left.map(sectionHtml).join('')}
          </aside>
          <div class="r-main-col">
            <header class="r-header r-header-col">
              <div class="r-identity">
                <h2 class="r-name">${esc(p.name || '你的姓名')}</h2>
                ${p.title ? `<p class="r-title">${esc(p.title)}</p>` : ''}
              </div>
            </header>
            ${summary}
            ${right.map(sectionHtml).join('')}
            ${!visible.length && !p.name && !p.summary ? empty : ''}
          </div>
        </div>`;
    } else {
      const header = `<header class="r-header">
        <div class="r-identity">
          <h2 class="r-name">${esc(p.name || '你的姓名')}</h2>
          ${p.title ? `<p class="r-title">${esc(p.title)}</p>` : ''}
          ${contactsHtml(p, false)}
        </div>
        <div class="r-avatar">${avatarHtml(p.avatar)}</div>
      </header>`;
      paper.innerHTML = header + summary + (visible.map(sectionHtml).join('') || empty);
    }
    updateZoom();
  }

  function renderScore() {
    const p = state.profile;
    const has = (sectionType) => state.sections.some(s => s.type === sectionType && s.items.some(it => it.primary || it.detail || linesToBullets(it.bullets).length));
    const checks = [p.name, p.title, p.phone, p.email, p.city, p.summary, has('education'), has('experience'), has('skills')];
    const score = Math.round(checks.filter(Boolean).length / checks.length * 100);
    $('#scoreNum').textContent = score + '%';
  }

  function updateZoom() {
    const paper = $('#paper');
    const scaler = $('#paperScaler');
    const baseH = Math.max(1123, paper.offsetHeight);
    scaler.style.setProperty('--zoom', zoom);
    scaler.style.width = (794 * zoom) + 'px';
    scaler.style.height = (baseH * zoom) + 'px';
    $('#zoomValue').textContent = Math.round(zoom * 100) + '%';
    const pages = Math.max(1, Math.ceil(baseH / 1123));
    $('#pageHint').textContent = `约 ${pages} 页`;
  }

  function fitZoom() {
    const stage = $('#previewStage');
    const avail = stage.clientWidth - 56;
    zoom = Math.max(0.38, Math.min(1, avail / 794));
    zoom = Math.round(zoom * 100) / 100;
    updateZoom();
  }

  function renderAll() {
    renderTemplatePills();
    renderThemeDots();
    renderEditor();
    renderPreview();
    renderScore();
  }

  // ---------- actions ----------
  function updateField(scope, itemId, field, value) {
    if (scope === 'profile') {
      state.profile[field] = value;
    } else if (field === 'title') {
      const sec = getSection(scope);
      if (sec) sec.title = value;
      const head = $('#editorBody').querySelector('.items-head h3');
      if (head) head.textContent = value;
      renderTabs();
    } else {
      const sec = getSection(scope);
      const it = sec?.items.find(x => x.id === itemId);
      if (!it) return;
      if (field === 'bullets') it.bullets = value.split('\n');
      else it[field] = value;
      const titleEl = $(`[data-card="${itemId}"] .item-title`);
      if (titleEl && field === 'primary') titleEl.textContent = value || '未命名条目';
    }
    save();
    renderPreview();
    renderScore();
  }

  function moveInArray(arr, id, dir) {
    const i = arr.findIndex(x => x.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= arr.length) return false;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    return true;
  }

  function handleClick(e) {
    const pill = e.target.closest('#templatePills [data-template-id]');
    if (pill) {
      state.template = pill.dataset.templateId;
      renderTemplatePills();
      renderPreview();
      save();
      return;
    }
    const dot = e.target.closest('#themeDots [data-theme]');
    if (dot) {
      state.theme = dot.dataset.theme;
      renderThemeDots();
      renderPreview();
      save();
      return;
    }
    const tab = e.target.closest('[data-tab]');
    if (tab) {
      activeTab = tab.dataset.tab;
      renderEditor();
      return;
    }
    const mobile = e.target.closest('.mobile-tab');
    if (mobile) {
      document.body.dataset.mobileView = mobile.dataset.view;
      document.querySelectorAll('.mobile-tab').forEach(b => b.classList.toggle('active', b === mobile));
      if (mobile.dataset.view === 'preview') requestAnimationFrame(fitZoom);
      return;
    }
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const act = btn.dataset.action;

    if (act === 'preset-avatar') {
      state.profile.avatar = { type: 'preset', value: btn.dataset.value };
      $('#avatarPreview').innerHTML = catSvg(btn.dataset.value);
      document.querySelectorAll('.avatar-preset').forEach(b => b.classList.toggle('active', b === btn));
      renderPreview(); save();
    } else if (act === 'add-item') {
      const sec = getSection(btn.dataset.section);
      if (!sec) return;
      sec.items.push(emptyItem());
      renderEditor(); renderPreview(); renderScore(); save();
      const cards = $('#editorBody').querySelectorAll('.item-card');
      cards[cards.length - 1]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (act === 'delete-item') {
      const sec = getSection(btn.dataset.section);
      if (!sec) return;
      sec.items = sec.items.filter(x => x.id !== btn.dataset.id);
      renderEditor(); renderPreview(); renderScore(); save();
    } else if (act === 'move-item') {
      const sec = getSection(btn.dataset.section);
      if (sec && moveInArray(sec.items, btn.dataset.id, Number(btn.dataset.dir))) {
        renderEditor(); renderPreview(); save();
      }
    } else if (act === 'move-section') {
      if (moveInArray(state.sections, btn.dataset.id, Number(btn.dataset.dir))) {
        renderTabs(); renderModulePanel(); renderPreview(); save();
      }
    } else if (act === 'delete-section') {
      const sec = getSection(btn.dataset.id);
      if (!sec) return;
      state.sections = state.sections.filter(s => s.id !== sec.id);
      if (activeTab === sec.id) activeTab = 'profile';
      renderEditor(); renderPreview(); save();
      toast(`已删除「${sec.title}」模块`);
    }
  }

  function handleInput(e) {
    const el = e.target;
    if (el.dataset && el.dataset.scope) {
      updateField(el.dataset.scope, el.dataset.item, el.dataset.field, el.value);
    }
  }

  function handleChange(e) {
    if (e.target.matches('[data-action="toggle-section"]')) {
      const sec = getSection(e.target.dataset.id);
      if (sec) { sec.visible = e.target.checked; renderTabs(); renderModulePanel(); renderPreview(); save(); }
    }
  }

  function handleAvatarUpload(file) {
    if (!file) return;
    if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type)) { toast('仅支持 PNG / JPG / WebP / GIF 图片', true); return; }
    if (file.size > MAX_AVATAR_BYTES) { toast('头像请控制在 1MB 以内', true); return; }
    const reader = new FileReader();
    reader.onload = () => {
      state.profile.avatar = { type: 'upload', value: String(reader.result) };
      $('#avatarPreview').innerHTML = `<img src="${esc(state.profile.avatar.value)}" alt="个人头像">`;
      document.querySelectorAll('.avatar-preset').forEach(b => b.classList.remove('active'));
      renderPreview(); save();
      toast('头像已更新');
    };
    reader.onerror = () => toast('读取图片失败，请重试', true);
    reader.readAsDataURL(file);
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `猫猫在线简历-${(state.profile.name || '未命名').replace(/[\\/:*?"<>|]/g, '')}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('简历数据已备份为 JSON');
  }

  function importJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (!data || typeof data !== 'object' || (!data.profile && !Array.isArray(data.sections))) {
          throw new Error('invalid');
        }
        state = normalize(data);
        activeTab = 'profile';
        renderAll(); save();
        toast('简历导入成功');
      } catch (err) {
        toast('导入失败：请选择有效的简历 JSON 文件', true);
      }
    };
    reader.onerror = () => toast('读取文件失败', true);
    reader.readAsText(file, 'utf-8');
  }

  // ---------- bind ----------
  document.addEventListener('click', handleClick);
  document.addEventListener('input', handleInput);
  document.addEventListener('change', (e) => {
    handleChange(e);
    if (e.target.id === 'avatarFile') handleAvatarUpload(e.target.files[0]);
    if (e.target.id === 'importFile') importJson(e.target.files[0]);
  });

  $('#btnImport').addEventListener('click', () => $('#importFile').click());
  $('#btnExport').addEventListener('click', exportJson);
  $('#btnPrint').addEventListener('click', () => {
    save();
    window.print();
  });
  $('#btnModulePanel').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    $('#modulePanel').hidden = open;
  });
  $('#btnAddSection').addEventListener('click', () => {
    const id = uid('sec');
    state.sections.push({ id, type: 'custom', title: '自定义模块', en: 'MORE', visible: true, items: [emptyItem()] });
    activeTab = id;
    renderEditor(); renderPreview(); save();
    toast('已新增自定义模块，可修改模块名称');
  });
  $('#btnLoadDemo').addEventListener('click', () => {
    state = clone(DEMO);
    activeTab = 'profile';
    renderAll(); save();
    toast('已恢复示例简历');
  });
  $('#btnClear').addEventListener('click', () => {
    if (!window.confirm('确定要清空全部简历内容吗？此操作不可撤销，建议先点击「备份」保存 JSON。')) return;
    const theme = state.theme;
    state = normalize({ theme, profile: {}, sections: state.sections.map(s => ({ id: s.id, type: s.type, title: s.title, visible: s.visible, items: [] })) });
    activeTab = 'profile';
    renderAll(); save();
    toast('内容已清空');
  });
  $('#btnZoomIn').addEventListener('click', () => { userZoomed = true; zoom = Math.min(1.4, Math.round((zoom + 0.1) * 100) / 100); updateZoom(); });
  $('#btnZoomOut').addEventListener('click', () => { userZoomed = true; zoom = Math.max(0.4, Math.round((zoom - 0.1) * 100) / 100); updateZoom(); });
  $('#btnFit').addEventListener('click', () => { userZoomed = false; fitZoom(); });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (!userZoomed) fitZoom(); }, 150);
  });

  renderAll();
  try {
    if (!localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      $('#saveStatus').textContent = '已保存';
    }
  } catch (err) { /* file:// 环境可能禁用存储，编辑仍可用 */ }
  requestAnimationFrame(fitZoom);
})();
