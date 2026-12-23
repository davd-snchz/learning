// Quiz component.
// <div data-quiz><script type="application/json">
//   [{"q":"...","options":["a","b","c"],"answer":0,"why":"..."}]
// </script></div>
// "answer" is zero-based. "neutral": true records a prediction without grading it.
// Text is inserted as plain text; keep options equal in word count.
for (const root of document.querySelectorAll('[data-quiz]')) {
  const items = JSON.parse(root.querySelector('script').textContent);
  const score = document.createElement('p');
  score.setAttribute('role', 'status');
  const graded = items.filter(i => !i.neutral).length;
  let done = 0, right = 0;
  for (const item of items) {
    const set = document.createElement('fieldset');
    set.className = 'q';
    const legend = document.createElement('legend');
    legend.textContent = item.q;
    const fb = document.createElement('p');
    fb.className = 'fb';
    fb.setAttribute('role', 'status');
    const buttons = item.options.map((text, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      b.addEventListener('click', () => {
        buttons.forEach(x => { x.disabled = true; });
        if (item.neutral) {
          b.textContent = text + ' (tu predicción)';
          fb.textContent = item.why;
          return;
        }
        const hit = i === item.answer;
        buttons[item.answer].classList.add('ok');
        if (!hit) b.classList.add('bad');
        fb.textContent = (hit ? 'Correcto. ' : 'No. ') + item.why;
        done++;
        if (hit) right++;
        if (done === graded) score.textContent = `Resultado: ${right} de ${graded}. Cuéntaselo a tu profesor en la terminal.`;
      });
      return b;
    });
    set.append(legend, ...buttons, fb);
    root.append(set);
  }
  root.append(score);
}
