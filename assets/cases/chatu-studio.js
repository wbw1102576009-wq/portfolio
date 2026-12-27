(() => {
  // The same case can be opened from the cover index or the work gallery.
  try {
    const entry = JSON.parse(sessionStorage.getItem('wb:portfolio-entry'));
    if (['cover','profile'].includes(entry?.id)) {
      document.querySelector('.folio-bar .folio-back').href = 'index.html#' + entry.id;
    }
  } catch {}
  const scenarios = {
    welcome: {
      role: '迎新助手',
      task: '新生报到的时间和地点',
      prompt: '第一次试问只用通用知识，还没有学校的迎新通知。',
      name: '云岚迎新助手',
      job: '解答新生报到时间、地点等问题',
      hello: '你好，我是云岚迎新助手。报到有什么疑问吗？',
      question: '我被录取了！什么时候报到？地点在哪儿？',
      first: '我还没有云岚大学的报到安排，请以学校的迎新通知为准。',
      title: '云岚大学新生报到通知',
      evidence: '新生报到时间为 9 月 6 日 8:00 至 16:00，报到点设在东区体育馆。',
      reply: '请在 9 月 6 日 8:00 至 16:00，前往云岚大学东区体育馆报到。'
    },
    visit: {
      role: '开放日助手',
      task: '校园开放日的预约方式和截止时间',
      prompt: '第一次试问只用通用知识，还没有学校的开放日公告。',
      name: '云岚开放日助手',
      job: '解答校园开放日的预约方式和截止时间',
      hello: '你好，我是云岚开放日助手。想来体验校园生活吗？',
      question: '校园开放日在哪预约？最晚什么时候报名？',
      first: '我还没有学校的预约通知，暂时无法确认报名入口和截止时间。',
      title: '云岚大学校园开放日公告',
      evidence: '开放日预约入口设在学校招生网首页，报名于 6 月 12 日 18:00 截止。',
      reply: '请在 6 月 12 日 18:00 前，通过学校招生网首页的预约入口报名。'
    }
  };

  document.querySelectorAll('[data-trial]').forEach(root => {
    const $ = selector => root.querySelector(selector);
    const topics = Array.from(root.querySelectorAll('[data-topic]'));
    const reset = $('[data-reset-trial]');
    const studio = document.querySelector('.cu-studio');
    const buildButtons = [...studio.querySelectorAll('[data-build]')];
    const greeting = studio.querySelector('#cu-greeting');
    const drafts = new Map();
    let selected = 'welcome';
    function previewGreeting() {
      drafts.set(selected, greeting.value);
      studio.querySelector('[data-greeting-preview]').textContent =
        greeting.value.trim() || '还没有欢迎语，试着写一句开场白。';
    }
    greeting.addEventListener('input', previewGreeting);
    buildButtons.forEach(button => button.addEventListener('click', () => {
      select(button.dataset.build);
      transition('choose', true);
    }));

    function select(topic) {
      const changed = selected !== topic;
      selected = topic;
      buildButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.build === topic)));
      for (const key of ['role','task','name','job','question']) {
        studio.querySelector('[data-build-' + key + ']').textContent = scenarios[topic][key];
      }
      greeting.value = drafts.get(topic) ?? scenarios[topic].hello;
      previewGreeting();
      if (changed && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        studio.querySelectorAll('.cu-instruction em,.cu-draft dd,.cu-preview p').forEach((node, i) => {
          node.animate([{opacity:.45,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:260,delay:40*i,easing:'ease-out'});
        });
      }
      topics.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.topic === topic)));
      $('.cu-prompt').textContent = '“' + scenarios[topic].question + '”';
      $('[data-mission]').textContent = scenarios[topic].prompt;
      reset.disabled = true;
    }

    function transition(stage, fromStudio = false) {
      const s = scenarios[selected];
      const start = stage === 'choose';
      const revised = stage === 'revised';
      root.dataset.stage = stage;
      $('.cu-starter').hidden = !start;
      $('.cu-workspace').hidden = start;
      reset.disabled = start;
      $('.cu-source').hidden = start;
      $('.cu-before').hidden = start;
      $('[data-source-state]').textContent = revised ? '已接入' : '待接入';
      $('.cu-verdict').hidden = !revised;
      $('.cu-verdict').textContent = selected === 'welcome' ? '核对通知，报到时间和地点都有了出处。' : '核对公告，预约入口和截止时间都有了出处。';
      $('.cu-after').hidden = !revised;
      $('.cu-material-tag').hidden = !revised;
      $('[data-supply]').hidden = stage !== 'asked';
      $('[data-replay]').hidden = !revised;
      const states = {
        choose: [topics.find(t => t.dataset.topic === selected), '请选择一条招生需求。'],
        asked: [$('[data-supply]'), s.first + '可补入' + s.title + '。'],
        revised: [$('[data-replay]'), '补入校方资料后，' + s.reply]
      };
      const [control, message] = states[stage];
      $('.cu-status').textContent = message;
      if (fromStudio) return;
      control.focus({ preventScroll: true });
      const bounds = root.getBoundingClientRect();
      const available = innerHeight - parseFloat(getComputedStyle(root).scrollMarginTop);
      const block = !start && bounds.height > available ? 'end' : 'start';
      if (bounds.bottom > innerHeight || bounds.top < 62) {
        root.scrollIntoView({ block, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }
    }

    topics.forEach(button => button.addEventListener('click', () => select(button.dataset.topic)));
    function firstAnswer(fromStudio) {
      const s = scenarios[selected];
      for (const field of ['name','job','question','first','title','evidence','reply']) {
        $('[data-' + field + ']').textContent = s[field];
      }
      transition('asked', fromStudio);
    }
    $('[data-generate]').addEventListener('click', () => firstAnswer(false));
    $('[data-supply]').addEventListener('click', () => transition('revised'));
    $('[data-replay]').addEventListener('click', () => {
      select(selected === 'welcome' ? 'visit' : 'welcome');
      transition('choose');
    });
    reset.addEventListener('click', () => {
      select(selected);
      transition('choose');
    });
    studio.querySelector('.cu-next').addEventListener('click', () => {
      firstAnswer(true);
      $('[data-supply]').focus({preventScroll:true});
    });
    select(selected);
  });
})();
