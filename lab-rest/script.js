// Лабораторная работа по оператору rest. Результаты смотрите в консоли браузера (F12).
console.log('=== Собрать оставшиеся аргументы (rest) ===');
function showArguments(first, second, ...others) { console.log('Первый:', first); console.log('Второй:', second); console.log('Остальные:', others); }
showArguments(1, 2, 3, 4, 5);
function collectArguments(...args) { return args; }
console.log(collectArguments('a', 'b', 'c'));

console.log('=== Объединить несколько массивов в один ===');
function merge(...arrays) { return [].concat(...arrays); }
console.log(merge([1,2,3], [4,5,6], [7,8,9]));

console.log('=== Собрать двумерный массив ===');
function unite(...arrays) { return arrays; }
console.log(unite([1,2,3], [4,5,6], [7,8,9]));

console.log('=== Среднее арифметическое любого количества чисел ===');
function average(...numbers) {
  if (numbers.length === 0) return 0;
  return numbers.reduce((total, number) => total + number, 0) / numbers.length;
}
console.log(average(1,2,3)); // 2
console.log(average(1,2,3,4)); // 2.5
console.log(average(1,2,3,4,5)); // 3
console.log(average()); // 0, если аргументов нет

console.log('=== Сумма аргументов (пример со страницы) ===');
function sum(...numbers) { return numbers.reduce((total, number) => total + number, 0); }
console.log(sum(1,2,3), sum(1,2,3,4), sum(1,2,3,4,5)); // 6, 10, 15
