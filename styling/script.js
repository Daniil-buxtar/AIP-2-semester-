// Стилизация элементов через style и classList.
const text = document.querySelector('#text'), colorButton = document.querySelector('#color'), sizeButton = document.querySelector('#size');
text.style.color = 'navy'; text.style.backgroundColor = 'lightyellow'; text.style.padding = '10px';
console.log('Начальный цвет:', text.style.color);
colorButton.addEventListener('click', () => { text.style.color = text.style.color === 'crimson' ? 'navy' : 'crimson'; });
sizeButton.addEventListener('click', () => { text.classList.toggle('large'); text.style.fontSize = text.classList.contains('large') ? '28px' : '16px'; });

