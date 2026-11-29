/* SYNTAX · AI 助教：自定义 API、流式回答、课程上下文注入 */
(function () {
  'use strict';

  var CFG_KEY = 'syntax.ai.cfg.v1';
  var CHAT_KEY = 'syntax.ai.chat.v1';

  var PRESETS = {
    openai: { label: 'OpenAI', base: 'https://api.openai.com/v1', model: 'gpt-4o-mini' },
    deepseek: { label: 'DeepSeek', base: 'https://api.deepseek.com/v1', model: 'deepseek-chat' },
    moonshot: { label: 'Moonshot', base: 'https://api.moonshot.cn/v1', model: 'moonshot-v1-8k' },
    zhipu: { label: '智谱 GLM', base: 'https://open.bigmodel.cn/api/paas/v4', model: 'glm-4-flash' },
    qwen: { label: '通义千问', base: 'https://dashscope.aliyuncs.com/compatible-mode/v1', model: 'qwen-plus' },
    ollama: { label: '本地 Ollama', base: 'http://localhost:11434/v1', model: 'qwen2.5:7b' },
    custom: { label: '自定义', base: '', model: '' }
  };

  var cfg = { provider: 'openai', base: PRESETS.openai.base, model: PRESETS.openai.model, key: '', temp: 0.4 };
  var history = [];
  var busy = false;
  var controller = null;

  try {
    var saved = JSON.parse(localStorage.getItem(CFG_KEY) || 'null');
    if (saved) cfg = Object.assign(cfg, saved);
    var hist = JSON.parse(localStorage.getItem(CHAT_KEY) || 'null');
    if (hist && hist.length) history = hist;
  } catch (e) {}

  function saveCfg() { try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch (e) {} }
  function saveHist() { try { localStorage.setItem(CHAT_KEY, JSON.stringify(history.slice(-30))); } catch (e) {} }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ---------------- Markdown（简化版，先转义再替换） ---------------- */
  function md(text) {
    var parts = String(text || '').split(/```/);
    return parts.map(function (p, i) {
      if (i % 2 === 1) {
        var nl = p.indexOf('\n');
        var lang = nl > -1 ? p.slice(0, nl).trim() : '';
        var body = nl > -1 ? p.slice(nl + 1) : p;
        return '<pre class="ai-code"><code>' + esc(body) + '</code></pre>';
      }
      var t = esc(p);
      t = t.replace(/`([^`]+)`/g, '<code class="ai-inline">$1</code>');
      t = t.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
      t = t.replace(/(^|\n)[-*] (.+)/g, '$1<span class="ai-li">·</span> $2');
      t = t.replace(/(^|\n)(\d+)\. (.+)/g, '$1<span class="ai-li">$2.</span> $3');
      return t.replace(/\n/g, '<br>');
    }).join('');
  }

  /* ---------------- 页面上下文 ---------------- */
  function context() {
    var title = document.title.replace(/ · SYNTAX.*$/, '');
    var open = [];
    Array.prototype.forEach.call(document.querySelectorAll('details.lesson[open]'), function (d) {
      var t = d.querySelector('.lesson__title');
      if (t) open.push(t.textContent.trim());
    });
    var stage = document.querySelector('.stage__title');
    var parts = ['当前页面：' + title];
    if (stage) parts.push('所在阶段：' + stage.textContent.trim());
    if (open.length) parts.push('用户正在看的课时：' + open.slice(0, 2).join(' / '));
    return parts.join('。');
  }

  function sysPrompt() {
    return '你是 SYNTAX 编程语言课程站的助教，面向中文学习者，风格像一位有十年经验的工程师：先给结论，再解释原因，最后给可执行的一步。' +
      '要求：1) 回答具体，避免空话；2) 代码用 markdown 代码块并标注语言；3) 不确定的 API 要说明不确定，禁止编造；' +
      '4) 用户问课程内容时，按「机制 → 例子 → 常见坑」组织；5) 回答控制在 400 字内，除非用户要求展开。' +
      '站点背景：44 门语言、8 条方向、每门课含要点、代码、坑、作业。' + context();
  }

  /* ---------------- DOM ---------------- */
  var fab, panel, bodyEl, form, input, modelEl, mask, settingsEl;

  function mount() {
    fab = document.createElement('button');
    fab.className = 'ai-fab';
    fab.type = 'button';
    fab.setAttribute('aria-label', '打开 AI 助教');
    fab.innerHTML = '<span class="ai-fab__mark">AI</span><span class="ai-fab__text">助教</span>';

    mask = document.createElement('div');
    mask.className = 'ai-mask';

    panel = document.createElement('aside');
    panel.className = 'ai-panel';
    panel.setAttribute('aria-hidden', 'true');
    panel.innerHTML =
      '<header class="ai-head">' +
        '<div class="ai-head__title"><b>助教</b><span id="aiModel"></span></div>' +
        '<div class="ai-head__acts">' +
          '<button type="button" class="ai-icon" data-ai-cfg title="API 设置">⚙</button>' +
          '<button type="button" class="ai-icon" data-ai-reset title="清空对话">↺</button>' +
          '<button type="button" class="ai-icon" data-ai-close title="关闭">×</button>' +
        '</div>' +
      '</header>' +
      '<div class="ai-body" id="aiBody"></div>' +
      '<form class="ai-form" id="aiForm">' +
        '<textarea id="aiText" rows="1" placeholder="问点什么：这节没懂 / 帮我改代码 / 出三道练习"></textarea>' +
        '<button type="submit" class="ai-send" id="aiSend">发送</button>' +
      '</form>' +
      '<div class="ai-foot">密钥只保存在本机浏览器 · 不会上传到本站</div>';

    document.body.appendChild(fab);
    document.body.appendChild(mask);
    document.body.appendChild(panel);

    bodyEl = panel.querySelector('#aiBody');
    form = panel.querySelector('#aiForm');
    input = panel.querySelector('#aiText');
    modelEl = panel.querySelector('#aiModel');

    fab.addEventListener('click', function () { toggle(true); });
    mask.addEventListener('click', function () { toggle(false); });
    panel.querySelector('[data-ai-close]').addEventListener('click', function () { toggle(false); });
    panel.querySelector('[data-ai-reset]').addEventListener('click', function () {
      history = []; saveHist(); render();
    });
    panel.querySelector('[data-ai-cfg]').addEventListener('click', showSettings);

    form.addEventListener('submit', function (e) { e.preventDefault(); send(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
    });
    input.addEventListener('input', function () {
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight, 120) + 'px';
    });

    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault(); toggle(panel.getAttribute('aria-hidden') === 'true');
      }
      if (e.key === 'Escape' && panel.getAttribute('aria-hidden') === 'false') toggle(false);
    });

    render();
  }

  function toggle(open) {
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
    panel.classList.toggle('open', open);
    mask.classList.toggle('open', open);
    fab.classList.toggle('hide', open);
    if (open) setTimeout(function () { input.focus(); }, 120);
  }

  function render() {
    modelEl.textContent = cfg.key ? (cfg.model || '未选模型') : '未配置';
    modelEl.classList.toggle('warn', !cfg.key);

    if (!history.length) {
      bodyEl.innerHTML =
        '<div class="ai-empty">' +
          '<div class="ai-empty__title">有问题，直接问。</div>' +
          '<p>我是这门课的助教。可以问概念、让我讲透一段代码，或者出题考你。回答会带上你正在看的课时。</p>' +
          '<div class="ai-quick">' +
            '<button type="button" data-q="把这节课的要点用三句话讲清楚，再给一个反例。">三句话讲清这节</button>' +
            '<button type="button" data-q="根据当前课时内容，给我三道由易到难的练习题，先不要给答案。">出三道练习</button>' +
            '<button type="button" data-q="这段代码在生产环境可能出什么问题？按严重程度排序。">代码风险审查</button>' +
            '<button type="button" data-q="用类比解释当前概念，再指出类比在哪儿会失效。">用类比解释</button>' +
          '</div>' +
        '</div>';
      Array.prototype.forEach.call(bodyEl.querySelectorAll('[data-q]'), function (b) {
        b.addEventListener('click', function () {
          input.value = b.getAttribute('data-q');
          send();
        });
      });
      return;
    }

    bodyEl.innerHTML = history.map(function (m) {
      return '<div class="ai-msg ai-msg--' + m.role + '">' +
        '<div class="ai-msg__role">' + (m.role === 'user' ? '你' : '助教') + '</div>' +
        '<div class="ai-msg__body">' + md(m.content) + '</div>' +
      '</div>';
    }).join('');
    bodyEl.scrollTop = bodyEl.scrollHeight;
  }

  function showSettings() {
    var p = PRESETS[cfg.provider] || PRESETS.custom;
    bodyEl.innerHTML =
      '<div class="ai-set">' +
        '<h4>接入你自己的模型</h4>' +
        '<p class="ai-set__hint">支持任何 OpenAI 兼容接口（OpenAI、DeepSeek、Moonshot、智谱、通义、Ollama、自建网关）。密钥只存在本机 localStorage。</p>' +
        '<label>服务商<select id="setProvider">' +
          Object.keys(PRESETS).map(function (k) {
            return '<option value="' + k + '"' + (k === cfg.provider ? ' selected' : '') + '>' + PRESETS[k].label + '</option>';
          }).join('') +
        '</select></label>' +
        '<label>Base URL<input id="setBase" type="text" spellcheck="false" value="' + esc(cfg.base) + '" placeholder="https://api.example.com/v1"></label>' +
        '<label>模型名<input id="setModel" type="text" spellcheck="false" value="' + esc(cfg.model) + '" placeholder="gpt-4o-mini"></label>' +
        '<label>API Key<input id="setKey" type="password" spellcheck="false" value="' + esc(cfg.key) + '" placeholder="sk-..."></label>' +
        '<label>温度<input id="setTemp" type="range" min="0" max="1" step="0.1" value="' + cfg.temp + '"><span id="setTempVal">' + cfg.temp + '</span></label>' +
        '<div class="ai-set__acts">' +
          '<button type="button" class="btn btn--ink" id="setSave">保存并使用</button>' +
          '<button type="button" class="btn btn--ghost" id="setBack">返回对话</button>' +
        '</div>' +
        '<div class="ai-set__tips">' +
          '<b>常见问题</b>' +
          '<p>· 401：密钥无效或已过期。</p>' +
          '<p>· 404：Base URL 少写或多写了 /v1。</p>' +
          '<p>· 浏览器跨域被拦：换支持 CORS 的服务，或本地起一个代理。</p>' +
          '<p>· 公司的网关通常需要额外 header，可先用 curl 验证。</p>' +
        '</div>' +
      '</div>';

    var sel = bodyEl.querySelector('#setProvider');
    sel.addEventListener('change', function () {
      var preset = PRESETS[sel.value];
      bodyEl.querySelector('#setBase').value = preset.base;
      bodyEl.querySelector('#setModel').value = preset.model;
    });
    var temp = bodyEl.querySelector('#setTemp');
    temp.addEventListener('input', function () { bodyEl.querySelector('#setTempVal').textContent = temp.value; });

    bodyEl.querySelector('#setSave').addEventListener('click', function () {
      cfg.provider = sel.value;
      cfg.base = bodyEl.querySelector('#setBase').value.trim();
      cfg.model = bodyEl.querySelector('#setModel').value.trim();
      cfg.key = bodyEl.querySelector('#setKey').value.trim();
      cfg.temp = Number(temp.value);
      saveCfg();
      render();
    });
    bodyEl.querySelector('#setBack').addEventListener('click', render);
  }

  function endpoint() {
    var b = String(cfg.base || '').trim().replace(/\/+$/, '');
    if (/\/chat\/completions$/.test(b)) return b;
    if (/\/v\d+$/.test(b)) return b + '/chat/completions';
    return b + '/v1/chat/completions';
  }

  function send() {
    var text = input.value.trim();
    if (!text || busy) return;

    if (!cfg.key || !cfg.base || !cfg.model) { showSettings(); return; }

    history.push({ role: 'user', content: text });
    saveHist();
    render();
    input.value = '';
    input.style.height = 'auto';

    busy = true;
    var sendBtn = panel.querySelector('#aiSend');
    sendBtn.textContent = '停止';
    sendBtn.classList.add('stop');

    var bubble = document.createElement('div');
    bubble.className = 'ai-msg ai-msg--assistant';
    bubble.innerHTML = '<div class="ai-msg__role">助教</div><div class="ai-msg__body"><span class="ai-dots">▍</span></div>';
    bodyEl.appendChild(bubble);
    var bodyNode = bubble.querySelector('.ai-msg__body');
    bodyEl.scrollTop = bodyEl.scrollHeight;

    var acc = '';
    controller = new AbortController();

    var messages = [{ role: 'system', content: sysPrompt() }].concat(history.slice(-10));

    fetch(endpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + cfg.key },
      body: JSON.stringify({ model: cfg.model, messages: messages, temperature: cfg.temp, stream: true }),
      signal: controller.signal
    }).then(function (res) {
      if (!res.ok) {
        return res.text().then(function (t) {
          var msg = 'HTTP ' + res.status;
          if (res.status === 401) msg += '：密钥无效';
          else if (res.status === 404) msg += '：接口地址不对，检查 Base URL 是否需要 /v1';
          else if (res.status === 429) msg += '：请求过于频繁或额度用尽';
          throw new Error(msg + (t ? ' — ' + t.slice(0, 160) : ''));
        });
      }
      var ct = res.headers.get('content-type') || '';
      if (ct.indexOf('text/event-stream') === -1) {
        return res.json().then(function (j) {
          acc = (j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) || '';
          bodyNode.innerHTML = md(acc);
        });
      }
      var reader = res.body.getReader();
      var dec = new TextDecoder();
      var buf = '';
      function pump() {
        return reader.read().then(function (r) {
          if (r.done) return;
          buf += dec.decode(r.value, { stream: true });
          var lines = buf.split('\n');
          buf = lines.pop();
          lines.forEach(function (line) {
            line = line.trim();
            if (line.indexOf('data:') !== 0) return;
            var data = line.slice(5).trim();
            if (!data || data === '[DONE]') return;
            try {
              var j = JSON.parse(data);
              var d = j.choices && j.choices[0] && j.choices[0].delta;
              if (d && d.content) {
                acc += d.content;
                bodyNode.innerHTML = md(acc) + '<span class="ai-dots">▍</span>';
                bodyEl.scrollTop = bodyEl.scrollHeight;
              }
            } catch (e) {}
          });
          return pump();
        });
      }
      return pump();
    }).then(function () {
      if (!acc) acc = '（模型没有返回内容，检查模型名是否可用）';
      bodyNode.innerHTML = md(acc);
      history.push({ role: 'assistant', content: acc });
      saveHist();
    }).catch(function (err) {
      if (err.name === 'AbortError') {
        if (acc) {
          bodyNode.innerHTML = md(acc) + '<span class="ai-stop-note">已停止</span>';
          history.push({ role: 'assistant', content: acc });
          saveHist();
        } else {
          bubble.remove();
        }
        return;
      }
      var msg = err && err.message ? err.message : String(err);
      if (err instanceof TypeError) msg = '网络请求失败：可能是跨域限制或地址不可达。见「设置」里的排查清单。';
      bodyNode.innerHTML = '<span class="ai-err">' + esc(msg) + '</span>';
    }).then(function () {
      busy = false;
      sendBtn.textContent = '发送';
      sendBtn.classList.remove('stop');
      controller = null;
      bodyEl.scrollTop = bodyEl.scrollHeight;
    });
  }

  panelSendHook();

  function panelSendHook() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('#aiSend');
      if (!btn || !busy || !controller) return;
      controller.abort();
    });
  }

  function init() {
    if (document.getElementById('aiFab')) return;
    mount();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
