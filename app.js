/* KitHub —— GitHub 实用工具整合站 */
(function () {
  'use strict';

  var DATA = window.KIT_DATA || { cats: [], tools: [] };
  var TOOLS = DATA.tools.slice();
  var CATS = DATA.cats;
  var catMap = {};
  CATS.forEach(function (c) { catMap[c.id] = c; });

  var PLAT = { win: 'Windows', mac: 'macOS', linux: 'Linux', docker: 'Docker', web: '网页', cli: '命令行' };
  var LANG_COLOR = {
    'Go': '#00ADD8', 'Rust': '#DEA584', 'Python': '#3572A5', 'JavaScript': '#F1E05A',
    'TypeScript': '#3178C6', 'C': '#555555', 'C++': '#F34B7D', 'C#': '#178600',
    'Java': '#B07219', 'Shell': '#89E051', 'PHP': '#4F5D95', 'Ruby': '#701516',
    'Swift': '#F05138', 'Kotlin': '#A97BFF', 'Dart': '#00B4AB', 'Vue': '#41B883',
    'HTML': '#E34C26', 'CSS': '#563D7C', 'Lua': '#000080', 'Vim Script': '#199F4B',
    'Markdown': '#083FA1', 'Jupyter Notebook': '#DA5B0B', 'Batchfile': '#C1F12E',
    'PowerShell': '#012456', 'Perl': '#0298C3', 'Assembly': '#6E4C13', 'Makefile': '#427819'
  };

  var state = { q: '', cat: 'all', plat: 'all', sort: 'stars', mirror: false };
  var MIRROR = 'https://gh-proxy.com/https://github.com/';
  var stack = load('kithub_stack', []);
  var starCache = load('kithub_stars', {});

  // ---------- utils ----------
  function $(id) { return document.getElementById(id); }
  function load(k, def) {
    try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; }
  }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtStars(n) {
    if (n >= 10000) return (n / 10000).toFixed(n >= 100000 ? 0 : 1).replace(/\.0$/, '') + '万';
    return String(n);
  }
  function avatarUrl(t) { return 'https://avatars.githubusercontent.com/' + t.owner + '?s=96'; }
  // GitHub 直连受限时自动切到镜像加速站（gh-proxy.com）
  function repoUrl(repo) { return state.mirror ? MIRROR + repo : 'https://github.com/' + repo; }
  function relUrl(repo) { return repoUrl(repo) + '/releases'; }
  function cloneUrl(repo) { return state.mirror ? MIRROR + repo + '.git' : 'https://github.com/' + repo + '.git'; }
  function copy(text) {
    var done = function () { toast('已复制到剪贴板'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast('复制失败，请手动选择'); }
      document.body.removeChild(ta);
    }
  }
  var toastTimer;
  function toast(msg) {
    var el = $('toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1900);
  }
  function byRepo(repo) {
    for (var i = 0; i < TOOLS.length; i++) if (TOOLS[i].repo === repo) return TOOLS[i];
    return null;
  }

  // ---------- 顶部统计 ----------
  function renderStats() {
    var total = TOOLS.reduce(function (a, t) { return a + t.stars; }, 0);
    $('statCount').textContent = TOOLS.length;
    $('statCats').textContent = CATS.length;
    $('statStars').textContent = fmtStars(total);
    $('genTime').textContent = DATA.generated || '–';
  }

  // ---------- 分类 ----------
  function countByCat(id) {
    if (id === 'all') return TOOLS.length;
    return TOOLS.filter(function (t) { return t.cat === id; }).length;
  }
  function renderCats() {
    var html = '<button class="cat' + (state.cat === 'all' ? ' on' : '') + '" data-cat="all">全部工具<span class="n">' + TOOLS.length + '</span></button>';
    CATS.forEach(function (c) {
      html += '<button class="cat' + (state.cat === c.id ? ' on' : '') + '" data-cat="' + c.id + '">' + esc(c.name) +
        '<span class="n">' + countByCat(c.id) + '</span></button>';
    });
    $('catList').innerHTML = html;
    $('catList').querySelectorAll('.cat').forEach(function (b) {
      b.onclick = function () { state.cat = b.dataset.cat; renderCats(); renderGrid(); };
    });

    // hero 快捷分类
    var quick = CATS.slice(0, 9).map(function (c) {
      return '<button data-cat="' + c.id + '">' + esc(c.name) + '</button>';
    }).join('');
    $('quickCats').innerHTML = quick;
    $('quickCats').querySelectorAll('button').forEach(function (b) {
      b.onclick = function () {
        state.cat = b.dataset.cat; renderCats(); renderGrid();
        $('library').scrollIntoView({ behavior: 'smooth' });
      };
    });
  }

  // ---------- 平台筛选 ----------
  function renderPlats() {
    var order = ['all', 'win', 'mac', 'linux', 'docker', 'web'];
    $('platChips').innerHTML = order.map(function (p) {
      var label = p === 'all' ? '全部平台' : PLAT[p];
      return '<button class="chip' + (state.plat === p ? ' on' : '') + '" data-p="' + p + '">' + label + '</button>';
    }).join('');
    $('platChips').querySelectorAll('.chip').forEach(function (b) {
      b.onclick = function () { state.plat = b.dataset.p; renderPlats(); renderGrid(); };
    });
  }

  // ---------- 列表 ----------
  function filtered() {
    var q = state.q.trim().toLowerCase();
    var list = TOOLS.filter(function (t) {
      if (state.cat !== 'all' && t.cat !== state.cat) return false;
      if (state.plat !== 'all' && (t.plat || []).indexOf(state.plat) === -1) return false;
      if (!q) return true;
      var hay = [t.name, t.repo, t.desc, t.tip, t.en, t.lang, (t.topics || []).join(' '), catMap[t.cat] ? catMap[t.cat].name : ''].join(' ').toLowerCase();
      return q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
    });
    if (state.sort === 'stars') list.sort(function (a, b) { return b.stars - a.stars; });
    else if (state.sort === 'pushed') list.sort(function (a, b) { return (b.pushed || '').localeCompare(a.pushed || ''); });
    else list.sort(function (a, b) { return a.name.localeCompare(b.name, 'zh'); });
    return list;
  }

  function cardHTML(t) {
    var inStack = stack.indexOf(t.repo) !== -1;
    var plats = (t.plat || []).map(function (p) { return '<span class="plat">' + (PLAT[p] || p) + '</span>'; }).join('');
    var lang = t.lang ? '<span class="lang"><i style="background:' + (LANG_COLOR[t.lang] || '#8b949e') + '"></i>' + esc(t.lang) + '</span>' : '';
    return '' +
      '<article class="card" data-repo="' + esc(t.repo) + '">' +
        '<div class="card-top">' +
          '<img class="avatar" loading="lazy" src="' + avatarUrl(t) + '" alt="" onerror="this.outerHTML=\'<div class=\\\'avatar fb\\\'>' + esc(t.name.charAt(0)) + '</div>\'">' +
          '<div class="card-title"><h4>' + esc(t.name) + '</h4><span class="repo">' + esc(t.repo) + '</span></div>' +
        '</div>' +
        '<p class="card-desc">' + esc(t.desc) + '</p>' +
        (t.tip ? '<div class="card-tip"><b>技巧</b> ' + esc(t.tip) + '</div>' : '') +
        '<div class="meta"><span class="stars">★ ' + fmtStars(t.stars) + '</span>' + lang + plats + '</div>' +
        '<div class="card-act">' +
          '<button class="mini" data-act="detail">详情</button>' +
          '<button class="mini add' + (inStack ? ' on' : '') + '" data-act="add">' + (inStack ? '✓ 已在清单' : '+ 清单') + '</button>' +
          '<span class="sp"></span>' +
          '<a class="mini" href="' + esc(repoUrl(t.repo)) + '" target="_blank" rel="noopener">' + (state.mirror ? '镜像 ↗' : 'GitHub ↗') + '</a>' +
        '</div>' +
      '</article>';
  }

  function renderGrid() {
    var list = filtered();
    var g = $('grid');
    g.innerHTML = list.map(cardHTML).join('');
    $('empty').hidden = list.length > 0;
    var catName = state.cat === 'all' ? '全部工具' : (catMap[state.cat] || {}).name;
    $('resultInfo').textContent = catName + ' · 共 ' + list.length + ' 个工具' + (state.q ? '（关键词：' + state.q + '）' : '');

    g.querySelectorAll('.card').forEach(function (card) {
      var repo = card.dataset.repo;
      card.querySelector('[data-act="detail"]').onclick = function () { openModal(repo); };
      card.querySelector('[data-act="add"]').onclick = function () { toggleStack(repo); };
      card.addEventListener('click', function (e) {
        if (e.target.closest('button, a')) return;
        openModal(repo);
      });
    });
  }

  // ---------- 详情弹窗 ----------
  function installCmds(t) {
    var out = [];
    var pm = t.pm || {};
    if (pm.winget) out.push(['winget', 'winget install --id ' + pm.winget + ' -e']);
    if (pm.scoop) out.push(['scoop', 'scoop install ' + pm.scoop]);
    if (pm.brew) out.push(['brew', 'brew install ' + pm.brew]);
    if (pm.apt) out.push(['apt', 'sudo apt install ' + pm.apt]);
    if (pm.pip) out.push(['pip', 'pip install ' + pm.pip]);
    if (pm.npm) out.push(['npm', 'npm i -g ' + pm.npm]);
    if (pm.cargo) out.push(['cargo', 'cargo install ' + pm.cargo]);
    out.push(['git', 'git clone ' + cloneUrl(t.repo)]);
    if (state.mirror) out.push(['git', 'git clone https://github.com/' + t.repo + '.git  # 直连可用时用这个']);
    return out;
  }

  function openModal(repo) {
    var t = byRepo(repo);
    if (!t) return;
    var cmds = installCmds(t).map(function (c) {
      return '<div class="cmd"><code>' + esc(c[1]) + '</code><button class="mini" data-copy="' + esc(c[1]) + '">复制</button></div>';
    }).join('');
    var related = TOOLS.filter(function (x) { return x.cat === t.cat && x.repo !== t.repo; })
      .sort(function (a, b) { return b.stars - a.stars; }).slice(0, 6)
      .map(function (x) {
        return '<div class="rel-item" data-repo="' + esc(x.repo) + '"><b>' + esc(x.name) + '</b><span>★ ' + fmtStars(x.stars) + ' · ' + esc(x.desc.slice(0, 18)) + '…</span></div>';
      }).join('');
    var inStack = stack.indexOf(t.repo) !== -1;

    $('modalCard').innerHTML = '' +
      '<div class="m-head">' +
        '<img class="avatar" src="' + avatarUrl(t) + '" alt="" onerror="this.style.visibility=\'hidden\'">' +
        '<div><h3>' + esc(t.name) + '</h3><div class="repo">' + esc(t.repo) + ' · ' + esc((catMap[t.cat] || {}).name || '') + '</div></div>' +
        '<button class="icon-btn m-close" data-close aria-label="关闭">✕</button>' +
      '</div>' +
      '<p class="m-desc">' + esc(t.desc) + '</p>' +
      (t.en ? '<p class="m-en">' + esc(t.en) + '</p>' : '') +
      (t.tip ? '<div class="m-tip"><b>实用技巧</b>　' + esc(t.tip) + '</div>' : '') +
      '<div class="m-stats">' +
        '<div class="stat"><span>星标</span><b>★ ' + fmtStars(t.stars) + '</b></div>' +
        '<div class="stat"><span>Fork</span><b>' + fmtStars(t.forks || 0) + '</b></div>' +
        '<div class="stat"><span>主要语言</span><b>' + esc(t.lang || '—') + '</b></div>' +
        '<div class="stat"><span>最近提交</span><b>' + esc(t.pushed || '—') + '</b></div>' +
      '</div>' +
      '<div class="m-links">' +
        '<a class="btn primary sm" href="' + esc(repoUrl(t.repo)) + '" target="_blank" rel="noopener">' + (state.mirror ? '打开仓库（镜像）↗' : '打开仓库 ↗') + '</a>' +
        '<a class="btn ghost sm" href="' + esc(relUrl(t.repo)) + '" target="_blank" rel="noopener">下载 Releases ↗</a>' +
        (t.home ? '<a class="btn ghost sm" href="' + esc(t.home) + '" target="_blank" rel="noopener">官网 ↗</a>' : '') +
        '<button class="btn ghost sm" id="mAdd">' + (inStack ? '✓ 已在装机清单' : '+ 加入装机清单') + '</button>' +
      '</div>' +
      '<div class="m-mirror">直连打不开或弹人机验证？试试镜像：' +
        '<a href="' + MIRROR + esc(t.repo) + '/releases" target="_blank" rel="noopener">镜像 Releases</a> · ' +
        '<a href="' + MIRROR + esc(t.repo) + '" target="_blank" rel="noopener">镜像仓库页</a>' +
      '</div>' +
      '<div class="m-sec">安装方式</div>' + cmds +
      '<div class="m-sec">同分类的其他工具</div><div class="rel">' + related + '</div>';

    $('modal').hidden = false;
    document.body.style.overflow = 'hidden';

    $('modalCard').querySelectorAll('[data-copy]').forEach(function (b) {
      b.onclick = function () { copy(b.dataset.copy); };
    });
    $('modalCard').querySelectorAll('.rel-item').forEach(function (el) {
      el.onclick = function () { openModal(el.dataset.repo); };
    });
    $('mAdd').onclick = function () {
      toggleStack(t.repo);
      $('mAdd').textContent = stack.indexOf(t.repo) !== -1 ? '✓ 已在装机清单' : '+ 加入装机清单';
    };
  }
  function closeModal() { $('modal').hidden = true; document.body.style.overflow = ''; }

  // ---------- 装机清单 ----------
  function toggleStack(repo) {
    var i = stack.indexOf(repo);
    if (i === -1) { stack.push(repo); toast('已加入装机清单'); }
    else { stack.splice(i, 1); toast('已从清单移除'); }
    save('kithub_stack', stack);
    updateStackUI();
    renderGrid();
    renderDrawer();
  }
  function updateStackUI() {
    var n = stack.length;
    $('stackCount').textContent = n;
    $('fabCount').textContent = n;
    $('fab').classList.toggle('hide', n === 0);
  }
  function renderDrawer() {
    var body = $('stackBody');
    if (!stack.length) {
      body.innerHTML = '<div class="s-empty">清单还是空的。<br>在工具卡片上点「+ 清单」把要装的工具加进来。</div>';
      return;
    }
    var items = stack.map(byRepo).filter(Boolean);
    var html = items.map(function (t) {
      return '<div class="s-item"><img src="' + avatarUrl(t) + '" alt=""><div style="flex:1;min-width:0"><b>' + esc(t.name) + '</b><span>' + esc(t.repo) + '</span></div>' +
        '<button class="mini" data-rm="' + esc(t.repo) + '">移除</button></div>';
    }).join('');
    body.innerHTML = html + '<div class="m-sec">安装脚本预览</div><pre class="pre" id="scriptPre"></pre>';
    $('scriptPre').textContent = buildScript();
    body.querySelectorAll('[data-rm]').forEach(function (b) {
      b.onclick = function () { toggleStack(b.dataset.rm); };
    });
  }
  function osKind() {
    var p = (navigator.platform || '') + (navigator.userAgent || '');
    if (/Win/i.test(p)) return 'win';
    if (/Mac/i.test(p)) return 'mac';
    return 'linux';
  }
  function buildScript() {
    var items = stack.map(byRepo).filter(Boolean);
    if (!items.length) return '# 清单为空';
    var os = osKind();
    var head = { win: '# Windows PowerShell 安装脚本', mac: '# macOS 安装脚本（Homebrew）', linux: '# Linux 安装脚本' }[os];
    var lines = [head, '# 由 KitHub 生成 ' + new Date().toISOString().slice(0, 10), ''];
    var rest = [];
    items.forEach(function (t) {
      var pm = t.pm || {};
      var cmd = null;
      if (os === 'win') cmd = pm.winget ? 'winget install --id ' + pm.winget + ' -e' : (pm.scoop ? 'scoop install ' + pm.scoop : (pm.pip ? 'pip install ' + pm.pip : (pm.npm ? 'npm i -g ' + pm.npm : null)));
      else if (os === 'mac') cmd = pm.brew ? 'brew install ' + pm.brew : (pm.pip ? 'pip install ' + pm.pip : (pm.npm ? 'npm i -g ' + pm.npm : null));
      else cmd = pm.apt ? 'sudo apt install ' + pm.apt : (pm.pip ? 'pip install ' + pm.pip : (pm.npm ? 'npm i -g ' + pm.npm : null));
      if (cmd) lines.push(cmd + '   # ' + t.name);
      else rest.push(t);
    });
    if (rest.length) {
      lines.push('', '# 以下工具请从 Releases 页面下载安装：');
      rest.forEach(function (t) { lines.push('# ' + t.name + '  https://github.com/' + t.repo + '/releases'); });
    }
    return lines.join('\n');
  }
  function buildMd() {
    var items = stack.map(byRepo).filter(Boolean);
    if (!items.length) return '# 我的装机清单\n\n（清单为空）\n';
    var md = '# 我的装机清单\n\n> 由 KitHub 生成 · ' + new Date().toISOString().slice(0, 10) + '\n\n';
    items.forEach(function (t) {
      md += '- **[' + t.name + '](https://github.com/' + t.repo + ')** —— ' + t.desc + '\n';
      if (t.tip) md += '  - 技巧：' + t.tip + '\n';
    });
    return md;
  }

  // ---------- 同步星标（走 ungh.cc：免鉴权、允许跨域、不会弹人机验证） ----------
  function applyStarCache() {
    TOOLS.forEach(function (t) {
      var c = starCache[t.repo];
      if (c) { t.stars = c.stars; t.pushed = c.pushed; }
    });
  }
  var syncing = false;
  function syncStars() {
    if (syncing) return;
    var list = filtered();
    if (!list.length) { toast('当前没有可同步的工具'); return; }
    syncing = true;
    var btn = $('syncBtn'), info = $('syncInfo');
    var total = list.length, done = 0, fail = 0, idx = 0, B = 6;
    btn.disabled = true;
    info.textContent = '同步中 0/' + total;

    function one(t) {
      return fetch('https://ungh.cc/repos/' + t.repo)
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!d || !d.repo) { fail++; return; }
          t.stars = d.repo.stars || t.stars;
          t.pushed = (d.repo.pushedAt || t.pushed || '').slice(0, 10);
          starCache[t.repo] = { stars: t.stars, pushed: t.pushed };
        })
        .catch(function () { fail++; });
    }
    function step() {
      if (idx >= total) return finish();
      var chunk = list.slice(idx, idx + B);
      idx += B;
      Promise.all(chunk.map(one)).then(function () {
        done = Math.min(idx, total);
        info.textContent = '同步中 ' + done + '/' + total;
        if (done % 30 === 0 || done === total) { save('kithub_stars', starCache); renderGrid(); }
        setTimeout(step, 150);
      });
    }
    function finish() {
      syncing = false;
      btn.disabled = false;
      save('kithub_stars', starCache);
      renderStats(); renderCats(); renderGrid();
      if (!fail) { info.textContent = '已同步 ' + total + ' 个工具的最新数据'; toast('星标同步完成'); }
      else { info.textContent = '已同步 ' + (total - fail) + '/' + total + '，' + fail + ' 个请求失败，可重试'; toast('部分同步失败，可重试'); }
    }
    step();
  }

  // ---------- GitHub 连通性检测 ----------
  // 用图片探测：被拦截/弹人机验证时返回的是 HTML，解码失败即判定为受限（比 fetch 更可靠）
  function setMirror(on, persist) {
    state.mirror = !!on;
    if (persist) save('kithub_mirror', state.mirror);
    var b = $('mirrorBtn');
    if (b) {
      b.textContent = state.mirror ? '🛡️ 镜像中' : '🔗 直连';
      b.classList.toggle('on', state.mirror);
    }
    renderGrid();
  }
  function detectGithub() {
    $('mirrorBtn').onclick = function () { setMirror(!state.mirror, true); toast(state.mirror ? '已切换到镜像加速站' : '已切换为 GitHub 直连'); };
    $('noticeClose').onclick = function () {
      $('ghNotice').hidden = true;
      save('kithub_gh_dismiss', true);
    };
    var pref = load('kithub_mirror', null);
    if (pref !== null) { setMirror(pref, false); return; }

    var done = false;
    var img = new Image();
    var timer = setTimeout(function () { if (!done) { done = true; blocked(); } }, 6000);
    img.onload = function () { if (!done) { done = true; clearTimeout(timer); setMirror(false, false); } };
    img.onerror = function () { if (!done) { done = true; clearTimeout(timer); blocked(); } };
    img.src = 'https://github.com/favicon.ico?_=' + Date.now();

    function blocked() {
      setMirror(true, false);
      if (!load('kithub_gh_dismiss', false)) $('ghNotice').hidden = false;
    }
  }

  // ---------- 主题 ----------
  function initTheme() {
    var saved = load('kithub_theme', null);
    var t = saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', t);
    $('themeBtn').onclick = function () {
      var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', cur);
      save('kithub_theme', cur);
    };
  }

  // ---------- 事件绑定 ----------
  function bind() {
    function onSearch(v) {
      state.q = v;
      if ($('search').value !== v) $('search').value = v;
      if ($('search2').value !== v) $('search2').value = v;
      renderGrid();
    }
    $('search').addEventListener('input', function () { onSearch(this.value); });
    $('search2').addEventListener('input', function () { onSearch(this.value); });
    $('sort').addEventListener('change', function () { state.sort = this.value; renderGrid(); });
    $('resetBtn').onclick = function () {
      state.q = ''; state.cat = 'all'; state.plat = 'all';
      $('search').value = ''; $('search2').value = '';
      renderCats(); renderPlats(); renderGrid();
    };
    $('syncBtn').onclick = syncStars;

    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
        e.preventDefault(); $('search').focus();
      }
      if (e.key === 'Escape') { closeModal(); $('drawer').hidden = true; document.body.style.overflow = ''; }
    });

    $('modal').addEventListener('click', function (e) {
      if (e.target.dataset.close !== undefined) closeModal();
    });
    $('drawer').addEventListener('click', function (e) {
      if (e.target.dataset.close !== undefined) { $('drawer').hidden = true; document.body.style.overflow = ''; }
    });
    function openDrawer() {
      renderDrawer();
      $('drawer').hidden = false;
      document.body.style.overflow = 'hidden';
    }
    $('openStack').onclick = openDrawer;
    $('openStack2').onclick = openDrawer;
    $('fab').onclick = openDrawer;

    $('copyScript').onclick = function () { copy(buildScript()); };
    $('copyMd').onclick = function () { copy(buildMd()); };
    $('dlMd').onclick = function () {
      var blob = new Blob([buildMd()], { type: 'text/markdown;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'kithub-装机清单.md';
      a.click();
      toast('已下载 Markdown 清单');
    };
    $('clearStack').onclick = function () {
      if (!stack.length) return;
      stack = []; save('kithub_stack', stack);
      updateStackUI(); renderGrid(); renderDrawer();
      toast('清单已清空');
    };
  }

  // ---------- init ----------
  applyStarCache();
  initTheme();
  renderStats();
  renderCats();
  renderPlats();
  renderGrid();
  updateStackUI();
  bind();
  detectGithub();
})();
