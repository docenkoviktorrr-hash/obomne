// Лёгкая неоновая пульсация
setInterval(() => {
  document.documentElement.style.setProperty(
    '--glow',
    Math.random() * 30 + 20 + 'px'
  );
}, 800);
