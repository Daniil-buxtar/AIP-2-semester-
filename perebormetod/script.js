// Откройте index.html в браузере и смотрите результаты в консоли (F12).

console.log('=== every: все элементы больше нуля ===');
const everyPositive = [1, 2, 3, 4, 5].every(elem => elem > 0);
console.log(everyPositive); // true

console.log('=== every: elem * порядковый номер меньше 30 ===');
// Порядковый номер здесь — привычный для задач номер от 1, поэтому используем index + 1.
const everyProductLessThan30 = [2, 4, 6, 8].every((elem, index) => elem * (index + 1) < 30);
console.log(everyProductLessThan30); // false (8 * 4 = 32)

console.log('=== filter: оставить положительные числа ===');
console.log([-5, 0, 3, -2, 8].filter(elem => elem > 0)); // [3, 8]

console.log('=== filter: оставить отрицательные числа ===');
console.log([-5, 0, 3, -2, 8].filter(elem => elem < 0)); // [-5, -2]

console.log('=== filter: числа больше нуля и меньше 10 ===');
console.log([-3, 0, 4, 10, 12, 7].filter(elem => elem > 0 && elem < 10)); // [4, 7]

console.log('=== filter: строки длиной больше 5 символов ===');
console.log(['кот', 'машина', 'программирование', 'домик'].filter(elem => elem.length > 5));

console.log('=== filter: elem * порядковый номер меньше 30 ===');
console.log([2, 4, 6, 8].filter((elem, index) => elem * (index + 1) < 30)); // [2, 4, 6]

console.log('=== filter: оставить обычные элементы, убрать подмассивы ===');
console.log([1, 2, [3, 4], 5, [6, 7]].filter(elem => !Array.isArray(elem))); // [1, 2, 5]

console.log('=== find: поиск первого подходящего элемента ===');
const findNumbers = [-3, 0, 4, 7, 12];
console.log(findNumbers.find(elem => elem > 5)); // 7
console.log(findNumbers.findIndex(elem => elem > 5)); // 3
// findLast и findLastIndex ищут с конца массива.
console.log(findNumbers.findLast(elem => elem > 5)); // 12
console.log(findNumbers.findLastIndex(elem => elem > 5)); // 4

console.log('=== forEach: сумма квадратов элементов ===');
const squareNumbers = [1, 2, 3, 4, 5];
let sumOfSquares = 0;
squareNumbers.forEach(elem => {
  sumOfSquares += elem ** 2;
});
console.log(sumOfSquares); // 55

console.log('=== map: квадратный корень каждого числа ===');
console.log([1, 4, 9, 16, 25].map(elem => Math.sqrt(elem))); // [1, 2, 3, 4, 5]

console.log('=== map: добавить ! в конец каждой строки ===');
console.log(['кот', 'машина', 'дом'].map(elem => elem + '!'));

console.log('=== map: перевернуть каждую строку ===');
console.log(['abc', '123', 'кот'].map(elem => elem.split('').reverse().join('')));

console.log('=== map: превратить строки цифр в массивы чисел ===');
const digitStrings = ['123', '456', '789'];
const digitArrays = digitStrings.map(str => str.split('').map(Number));
console.log(digitArrays); // [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

console.log('=== map: умножить число на его порядковый номер ===');
console.log([2, 4, 6, 8].map((elem, index) => elem * (index + 1))); // [2, 8, 18, 32]

console.log('=== reduce: сумма элементов массива ===');
console.log([1, 2, 3, 4, 5].reduce((sum, elem) => sum + elem, 0)); // 15

console.log('=== reduceRight: собрать строку справа налево ===');
console.log(['a', 'b', 'c'].reduceRight((result, elem) => result + elem, '')); // 'cba'

console.log('=== some: в массиве есть число больше нуля ===');
console.log([-5, -2, 0, 3].some(elem => elem > 0)); // true

console.log('=== some: хотя бы один elem * порядковый номер больше 30 ===');
console.log([2, 4, 6, 8].some((elem, index) => elem * (index + 1) > 30)); // true (8 * 4 = 32)
