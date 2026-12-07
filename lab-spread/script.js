// Лабораторная работа по оператору spread. Результаты смотрите в консоли браузера (F12).
console.log('=== Передача массива как отдельных аргументов ===');
function sumFive(a, b, c, d, e) { return a + b + c + d + e; }
const fiveNumbers = [1, 2, 3, 4, 5];
console.log(sumFive(...fiveNumbers)); // 15

console.log('=== Минимум массива через Math.min и spread ===');
const values = [8, -3, 14, 0, 5, -11, 6];
console.log(Math.min(...values)); // -11

console.log('=== Разбить число и строку на символы ===');
console.log([...String(12345)]); // ['1', '2', '3', '4', '5']
console.log([..."abcde"]); // ['a', 'b', 'c', 'd', 'e']
function joinWithDashes(a, b, c, d, e) { return `${a}-${b}-${c}-${d}-${e}`; }
console.log(joinWithDashes(...'abcde')); // 'a-b-c-d-e'

console.log('=== Объединение массивов и создание копии ===');
const first = [1, 2, 3], second = [4, 5, 6];
console.log(['a', ...first, 'b', ...second]);
console.log([...first, ...first]);
const copy = [...first];
console.log(copy, copy === first); // [1, 2, 3], false

console.log('=== Передача нескольких массивов в функцию ===');
function addFive(a, b, c, d, e) { return a + b + c + d + e; }
console.log(addFive(...[1, 2], ...[3, 4, 5])); // 15
console.log(addFive(1, ...[2, 3, 4], 5)); // 15
function sumHalves(a,b,c,d,e,f,g,h) { return (a+b+c+d)*(e+f+g+h); }
console.log(sumHalves(1, ...[2,3,4], 5, ...[6], ...[7,8])); // 162
