// Задание 1: точка с запятой перед IIFE (ответ: 1)
let str1 = 'str';

(function() {
	console.log('Задание 1:', 1);
})();

// Задание 2: без точки с запятой — ошибка
// let str2 = 'str'
// (function() { ... })();
// JS воспримет это как вызов str2(...) → TypeError: str2 is not a function.
// Показываем через eval + try/catch, чтобы скрипт не упал.
try {
	eval("let str2 = 'str'\n(function() { console.log(1); })();");
} catch (e) {
	console.log('Задание 2: ошибка —', e.message);
}

// Задание 3: IIFE с вызовом внутри скобок (ответ: '!')
let result3 = (function() {
	return '!';
}());

console.log('Задание 3:', result3); // '!'

// Задание 4: IIFE с вызовом снаружи скобок (ответ: '!')
let result4 = (function() {
	return '!';
})();

console.log('Задание 4:', result4); // '!'

// Задание 5: функция НЕ вызвана — в result5 сама функция (ответ: Function)
let result5 = (function() {
	return '!';
});

console.log('Задание 5:', result5); // [Function (anonymous)]

// Задание 6: функция присвоена, затем вызвана (ответ: '!')
let result6 = (function() {
	return '!';
});

console.log('Задание 6:', result6()); // '!'

// Задание 7: сумма двух IIFE (ответ: 3)
let result7 = function() {return 1;}() + function() {return 2;}();
console.log('Задание 7:', result7); // 3