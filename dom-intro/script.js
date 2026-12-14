// Введение в DOM: поиск, чтение и изменение элементов.
const title = document.querySelector('#title');
const paragraphs = document.querySelectorAll('.text');
const field = document.querySelector('#field');
const button = document.querySelector('#button');
console.log('Элемент:', title, 'Абзацев:', paragraphs.length, 'Значение поля:', field.value);
title.textContent = 'Заголовок изменён через DOM';
paragraphs.forEach((paragraph, index) => paragraph.textContent = `Абзац номер ${index + 1}`);
button.addEventListener('click', () => { title.textContent = `Привет, ${field.value}`; console.log('Кнопка нажата'); });

