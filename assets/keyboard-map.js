(() => {
  const face = document.querySelector('.keyboard-face');
  const tooltip = document.querySelector('.key-hover-label');
  if (!face || !tooltip) return;

  // Logitech Alto Keys K98M layout.
  const rows = [
    { y: 0, x: 0, keys: [['Esc','esc'], ['F1','F1',1,.5], ['F2','F2'], ['F3','F3'], ['F4','F4'], ['F5','F5',1,.5], ['F6','F6'], ['F7','F7'], ['F8','F8'], ['F9','F9',1,.5], ['F10','F10'], ['F11','F11'], ['F12','F12'], ['Del','del',1,1], ['End','end'], ['PgUp','pg▲'], ['PgDn','pg▼']] },
    { y: 1.25, x: 0, keys: [['~','~'], ['1','1'], ['2','2'], ['3','3'], ['4','4'], ['5','5'], ['6','6'], ['7','7'], ['8','8'], ['9','9'], ['0','0'], ['-','-'], ['=','='], ['Backspace','←',2], ['NumLock','num',1,.5], ['NumpadDivide','/'], ['NumpadMultiply','*'], ['NumpadMinus','-']] },
    { y: 2.25, x: 0, keys: [['Tab','tab',1.5], ['Q','Q'], ['W','W'], ['E','E'], ['R','R'], ['T','T'], ['Y','Y'], ['U','U'], ['I','I'], ['O','O'], ['P','P'], ['[','['], [']',']'], ['\\','\\',1.5], ['Numpad7','7',1,.5], ['Numpad8','8'], ['Numpad9','9'], ['NumpadPlus','+',1,0,2]] },
    { y: 3.25, x: 0, keys: [['Caps','caps',1.75], ['A','A'], ['S','S'], ['D','D'], ['F','F'], ['G','G'], ['H','H'], ['J','J'], ['K','K'], ['L','L'], [';',';'], ["'","'"], ['Enter','↵',2.25], ['Numpad4','4',1,.5], ['Numpad5','5'], ['Numpad6','6']] },
    { y: 4.25, x: 0, keys: [['Shift','shift',2.25], ['Z','Z'], ['X','X'], ['C','C'], ['V','V'], ['B','B'], ['N','N'], ['M','M'], [',',','], ['.','.'], ['/','/'], ['Shift','shift',1.75], ['Numpad1','1',1,1.5], ['Numpad2','2'], ['Numpad3','3'], ['NumpadEnter','↵',1,0,2]] },
    { y: 4.5, x: 0, keys: [['↑','↑',1,14.25]] },
    { y: 5.25, x: 0, keys: [['Ctrl','ctrl',1.25], ['Win','start',1.25], ['Alt','alt',1.25], ['Space','',6.25], ['Alt','alt'], ['Fn','fn'], ['Ctrl','ctrl'], ['Numpad0','0',1,3.5], ['NumpadDecimal','.']] },
    { y: 5.58, x: 0, keys: [['←','←',1,13.25], ['↓','↓'], ['→','→']] }
  ];

  const switchCards = new Map(
    [...document.querySelectorAll('[data-axis-card]')].map((card) => [card.dataset.axisCard,
      card.querySelector('h3')?.textContent.trim() || '未命名軸體'
    ])
  );

  const buttons = [];
  const hoverLabels = { silver: 'G銀Pro 3.0', white: 'G白Pro 3.0', yellow: 'G黃Pro 3.0', marble: '大理石軸' };
  for (const row of rows) {
    let x = row.x;
    for (const [name, legend, width = 1, gap = 0, height = 1] of row.keys) {
      x += gap;
      const key = document.createElement('button');
      key.type = 'button';
      key.className = 'key';
      key.dataset.key = name;
      key.dataset.layoutX = x;
      key.dataset.layoutY = row.y;
      key.dataset.layoutWidth = width;
      key.dataset.layoutHeight = height;
      const [upper, lower] = legend.split('\n');
      if (upper) {
        const main = document.createElement('span');
        main.className = 'key-main-legend';
        main.textContent = upper;
        key.append(main);
      }
      if (lower) {
        const sub = document.createElement('span');
        sub.className = 'key-sub-legend';
        sub.textContent = lower;
        key.append(sub);
      }
      face.append(key);
      buttons.push(key);
      x += width;
    }
  }

  function sizeKeyboard() {
    const unit = Math.min(42, Math.max(30, window.innerWidth * 0.026));
    face.style.setProperty('--face-width', `${19.75 * unit}px`);
    face.style.setProperty('--face-height', `${6.7 * unit}px`);
    face.style.setProperty('--unit', `${unit}px`);
    face.parentElement.style.setProperty('--device-width', `${19.75 * unit + 30}px`);
    buttons.forEach((key) => {
      key.style.left = `${Number(key.dataset.layoutX) * unit}px`;
      key.style.top = `${Number(key.dataset.layoutY) * unit}px`;
      key.style.width = `${Number(key.dataset.layoutWidth) * unit}px`;
      key.style.height = `${Number(key.dataset.layoutHeight) * unit}px`;
    });
  }
  sizeKeyboard();
  window.addEventListener('resize', sizeKeyboard);

  const assign = (label, axis, occurrence = null) => {
    const matches = buttons.filter((key) => key.dataset.key === label);
    const selected = occurrence === null ? matches : [matches[occurrence]].filter(Boolean);
    selected.forEach((key) => { key.dataset.axis = axis; });
  };

  // Most keys keep factory Marble switches; override the keys in the custom groups.
  buttons.forEach((key) => { key.dataset.axis = 'marble'; });
  ['Esc', 'Del', 'End', 'PgUp', 'PgDn', 'NumLock', 'NumpadDivide', 'NumpadMultiply', 'NumpadMinus'].forEach((keyName) => assign(keyName, 'yellow'));
  ['Caps', 'Win', 'Fn'].forEach((keyName) => assign(keyName, 'yellow'));
  assign('Alt', 'yellow', 0); // Left Alt
  assign('Alt', 'yellow', 1); // Right Alt
  assign('Ctrl', 'yellow', 1); // Right Ctrl
  assign('Shift', 'yellow', 1); // Right Shift
  assign('Enter', 'marble'); // Main typing Enter
  assign('Tab', 'silver');
  assign('Ctrl', 'white', 0); // Left Ctrl
  assign('Backspace', 'white');
  assign('Shift', 'white', 0); // Left Shift
  assign('Space', 'silver');
  assign('NumpadPlus', 'yellow');
  assign('NumpadEnter', 'yellow');

  function placeTooltip(x, y) {
    tooltip.classList.add('is-visible');
    const bounds = tooltip.getBoundingClientRect();
    const left = x + 14 + bounds.width > window.innerWidth - 8 ? x - bounds.width - 14 : x + 14;
    const top = y + 14 + bounds.height > window.innerHeight - 8 ? y - bounds.height - 14 : y + 14;
    tooltip.style.left = `${Math.max(8, left)}px`;
    tooltip.style.top = `${Math.max(8, top)}px`;
  }

  function showKey(key, x, y) {
    const axis = key.dataset.axis;
    buttons.forEach((item) => item.classList.toggle('is-active', item === key));
    document.querySelectorAll('[data-axis-card]').forEach((card) => {
      card.classList.toggle('is-active', card.dataset.axisCard === axis);
    });
    tooltip.textContent = hoverLabels[axis] || switchCards.get(axis) || '尚未標示軸體';
    tooltip.style.setProperty('--tip-accent', getComputedStyle(key).getPropertyValue('--keycap').trim() || '#8cf0c2');
    placeTooltip(x, y);
  }

  function hideTooltip() {
    tooltip.classList.remove('is-visible');
    buttons.forEach((item) => item.classList.remove('is-active'));
    document.querySelectorAll('[data-axis-card]').forEach((card) => card.classList.remove('is-active'));
  }

  buttons.forEach((key) => {
    const axisName = hoverLabels[key.dataset.axis] || switchCards.get(key.dataset.axis) || '尚未標示軸體';
    key.setAttribute('aria-label', `${key.dataset.key} 鍵，${axisName}`);
    key.addEventListener('mouseenter', (event) => showKey(key, event.clientX, event.clientY));
    key.addEventListener('mousemove', (event) => showKey(key, event.clientX, event.clientY));
    key.addEventListener('mouseleave', hideTooltip);
    key.addEventListener('focus', () => {
      const rect = key.getBoundingClientRect();
      showKey(key, rect.right, rect.top + rect.height / 2);
    });
    key.addEventListener('blur', hideTooltip);
    key.addEventListener('click', (event) => showKey(key, event.clientX, event.clientY));
  });
})();
