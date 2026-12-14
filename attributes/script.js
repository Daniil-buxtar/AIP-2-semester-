// Атрибуты, классы и data-атрибуты.
const field = document.querySelector('#field'), message = document.querySelector('#message'), toggle = document.querySelector('#toggle');
console.log('value существует:', field.hasAttribute('value'));
console.log('value:', field.getAttribute('value'), 'data-role:', field.dataset.role);
field.setAttribute('title', 'Подсказка для поля');
message.classList.add('new'); message.classList.remove('old');
console.log('Количество классов:', message.classList.length, 'Есть active:', message.classList.contains('active'), [...message.classList]);
toggle.addEventListener('click', () => { message.classList.toggle('highlight'); console.log('highlight:', message.classList.contains('highlight')); });

