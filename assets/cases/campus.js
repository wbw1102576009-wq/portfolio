(() => {
  // All names, questions and results belong to this local illustration.
  const topics = {
    policy: [
      ['报考时需要哪些选考科目？', '计算机专业要求选考物理、化学。'],
      ['符合什么条件可以转专业？', '大一结束后可申请转专业，需参加目标院系的考核。']
    ],
    major: [
      ['计算机专业主要学什么？', '主要课程有数据结构、计算机网络和操作系统。'],
      ['学校有哪些设计类专业？', '设计学院开设视觉传达设计和产品设计。']
    ]
  };
  const services = {
    plan: '今年在江苏计划招生 120 人，计算机专业招收 15 人。',
    score: '去年江苏物理类最低录取分为 585 分。',
    phone: '招生办电话 0000-12345678，工作日 9:00 至 17:00 接听。',
    report: '先选择生源省份，再填写选考科目、分数与位次。'
  };
  document.querySelectorAll('[data-campus]').forEach(lab => {
    const output = lab.querySelector('.campus-lab-response');
    const choices = lab.querySelectorAll('[data-question]');
    const buttons = lab.querySelectorAll('.campus-lab-app button');
    function display(text, active) {
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button === active)));
      output.textContent = text;
    }
    lab.querySelectorAll('[data-service]').forEach(input => {
      const entry = lab.querySelector('[data-entry="' + input.dataset.service + '"]');
      const update = () => { entry.hidden = !input.checked; };
      update();
      input.addEventListener('change', () => {
        update();
        display((input.checked ? '已添加' : '已隐藏') + '「' + entry.textContent.trim() + '」入口。');
      });
    });
    const controls = lab.querySelectorAll('[name="campus-lab-topic"]');
    function updateQuestions(input) {
      choices.forEach((button, i) => {
        const [question, answer] = topics[input.value][i];
        button.textContent = question;
        button.dataset.answer = answer;
      });
    }
    controls.forEach(input => {
      if (input.checked) updateQuestions(input);
      input.addEventListener('change', () => {
        updateQuestions(input);
        display('已切换到「' + input.closest('label').textContent.trim() + '」问题。');
      });
    });
    buttons.forEach(button => button.addEventListener('click', () => {
      display(button.dataset.answer || services[button.dataset.entry], button);
    }));
  });
})();
