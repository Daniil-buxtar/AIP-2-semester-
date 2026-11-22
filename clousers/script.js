// Задание 1: локальная переменная счётчика (ответ: 0, 0, 0)
function func1() {
	let num = 0;

	return function() {
		console.log('Задание 1:', num);
		num++;
	};
}

func1()();
func1()();
func1()(); // каждый вызов создаёт своё замыкание → всегда 0

// Задание 2: локальная переменная счётчика через test = func (ответ: 0, 0, 0)
function func2() {
	let num = 0;

	return function() {
		console.log('Задание 2:', num);
		num++;
	};
}

let test2 = func2;

test2()();
test2()();
test2()(); // то же самое — каждый вызов func2() создаёт новое замыкание

// Задание 3: лексическое окружение (ответ 3)
function test3() {
	let num1 = 1;
	let num2 = 2;

	return function() {
		return num1 + num2;
	};
}

let func3 = test3();
console.log('Задание 3:', func3()); // 3

// Задание 4: лексическое окружение (ответ 3)
function test4() {
	let num1 = 1;
	let num2 = 2;

	return function() {
		return num1 + num2;
	};
}

console.log('Задание 4:', test4()()); // 3

// Задание 5: лексическое окружение (ответ 3)
function test5() {
	let num1 = 1;

	return function() {
		return num1 + num2;
	};
}

let num2 = 2;
let func5 = test5();
console.log('Задание 5:', func5()); // 3 (num2 берётся из глобального окружения)

// Задание 6: лексическое окружение (ответ 1)
function test6() {
	let num = 1;

	return function() {
		return num;
	};
}

let num = 2;
let func6 = test6();
console.log('Задание 6:', func6()); // 1 (num из замыкания, не глобальная)