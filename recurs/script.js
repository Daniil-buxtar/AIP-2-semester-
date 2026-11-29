// Откройте index.html в браузере и смотрите результаты в консоли (F12).

console.log('=== 1. Числа от 1 до 10 ===');
function printFromOneToTen(number = 1) {
  if (number > 10) return;
  console.log(number);
  printFromOneToTen(number + 1);
}
printFromOneToTen();

console.log('=== 2. Вывод элементов массива через рекурсию ===');
function printArrayRecursively(arr) {
  if (arr.length === 0) return;
  console.log(arr.shift());
  printArrayRecursively(arr);
}
printArrayRecursively([1, 2, 3, 4, 5]);

console.log('=== 3. Сумма квадратов элементов массива ===');
function sumOfSquares(arr, index = 0) {
  if (index >= arr.length) return 0;
  return arr[index] ** 2 + sumOfSquares(arr, index + 1);
}
console.log(sumOfSquares([1, 2, 3, 4, 5])); // 55

console.log('=== 4. Примитивные элементы многомерного массива ===');
const nestedArray = [1, [2, 7, 8], [3, 4, [5, [6, 7]]]];
function printPrimitiveValues(value) {
  if (Array.isArray(value)) {
    for (const item of value) printPrimitiveValues(item);
  } else {
    console.log(value);
  }
}
printPrimitiveValues(nestedArray);

console.log('=== 5. Примитивные элементы многомерного объекта ===');
const nestedObject = {
  a: 1,
  b: { c: 2, d: 3, e: 4 },
  f: { g: 5, j: 6, k: { l: 7, m: { n: 8, o: 9 } } }
};
function printObjectValues(value) {
  if (value !== null && typeof value === 'object') {
    for (const key of Object.keys(value)) printObjectValues(value[key]);
  } else {
    console.log(value);
  }
}
printObjectValues(nestedObject);

console.log('=== 6. Преобразование многомерного массива в одномерный ===');
function flattenRecursively(arr) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) result.push(...flattenRecursively(item));
    else result.push(item);
  }
  return result;
}
console.log(flattenRecursively(nestedArray)); // [1, 2, 7, 8, 3, 4, 5, 6, 7]

console.log('=== 7. Возведение чисел многомерного массива в квадрат ===');
function squareNumbersRecursively(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) squareNumbersRecursively(arr[i]);
    else if (typeof arr[i] === 'number') arr[i] **= 2;
  }
  return arr;
}
console.log(squareNumbersRecursively([1, [2, 7, 8], [3, 4, [5, 6]]]));
// [1, [4, 49, 64], [9, 16, [25, 36]]]

console.log('=== 8. Сумма элементов многомерного массива ===');
function sumNestedArray(arr) {
  let sum = 0;
  for (const item of arr) {
    sum += Array.isArray(item) ? sumNestedArray(item) : item;
  }
  return sum;
}
console.log(sumNestedArray(nestedArray)); // 43

console.log('=== 9. Сумма элементов многомерного объекта ===');
function sumObjectValues(value) {
  let sum = 0;
  for (const key of Object.keys(value)) {
    const item = value[key];
    sum += item !== null && typeof item === 'object'
      ? sumObjectValues(item)
      : (typeof item === 'number' ? item : 0);
  }
  return sum;
}
console.log(sumObjectValues(nestedObject)); // 45

console.log('=== 10. Склеивание строк многомерного массива ===');
function joinStringsRecursively(arr) {
  let result = '';
  for (const item of arr) {
    result += Array.isArray(item) ? joinStringsRecursively(item) : item;
  }
  return result;
}
console.log(joinStringsRecursively(['a', ['b', 'c', 'd'], ['e', 'f', ['g', ['j', 'k']]]]));
// 'abcdefgjk'
