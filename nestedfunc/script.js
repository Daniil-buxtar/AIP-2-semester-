// Задание 1: вложенные функции
function func1(num1, num2) {
	function square(num) {
		return num * num;
	}

	function cube(num) {
		return num * num * num;
	}

	return square(num1) + cube(num2);
}

console.log('Задание 1:', func1(2, 3)); // 31

// Задание 2: любой уровень вложенности
function func2() {
	return function() {
		return function() {
			return function() {
				return function() {
					return '!';
				};
			};
		};
	};
}

console.log('Задание 2:', func2()()()()()); // '!'

// Задание 3: стрелочные функции
function filter(arr, callback) {
	let res = [];

	for (let elem of arr) {
		if (callback(elem) === true) {
			res.push(elem);
		}
	}

	return res;
}

let result3 = filter([1, 2, 3, 4, 5], elem => elem > 0);
console.log('Задание 3:', result3); // [1, 2, 3, 4, 5]

// Задание 4: коллбэки
function each(arr, callback) {
	let result = [];

	for (let elem of arr) {
		result.push(callback(elem));
	}

	return result;
}

let result4 = each([1, 2, 3, 4, 5], num => num * 2);
console.log('Задание 4:', result4); // [2, 4, 6, 8, 10]

// Задание 5: параметры внешней функции (ответ 3)
function test5(num1, num2) {
	function func() {
		console.log('Задание 5:', num1 + num2);
	}

	func();
}

test5(1, 2); // 3

// Задание 6: параметры внешней функции (ответ 4)
function test6(num1, num2) {
	function func() {
		console.log('Задание 6:', num1 + num2);
	}

	num1 = 2;
	func();
}

test6(1, 2); // 4

// Задание 7: параметры внешней и внутренней функций (ответ 1)
function test7(num) {
	function func(localNum) {
		console.log('Задание 7:', localNum);
	}

	func(num);
}

test7(1); // 1

// Задание 8: параметры внешней и внутренней функций (ответ 2)
function test8(num) {
	function func(localNum) {
		console.log('Задание 8:', localNum);
	}

	func(num + 1);
}

test8(1); // 2

// Задание 9: параметры внешней и внутренней функций (ответ 1)
function test9(num) {
	function func(localNum) {
		console.log('Задание 9:', num);
	}

	func(num + 1);
}

test9(1); // 1

// Задание 10: параметры внешней и внутренней функций (ответ 1)
function test10(num) {
	function func(localNum) {
		localNum = 2;
	}

	func(num);
	console.log('Задание 10:', num);
}

test10(1); // 1

// Задание 11: параметры внешней и внутренней функций (ответ: ошибка)
// localNum не видна снаружи func — ReferenceError: localNum is not defined.
// Ловим через try/catch, чтобы скрипт не остановился.
function test11(num) {
	function func(localNum) {
		localNum = 2;
	}

	func(num);

	try {
		console.log('Задание 11:', localNum);
	} catch (e) {
		console.log('Задание 11: ошибка —', e.message);
	}
}

test11(1); // ReferenceError: localNum is not defined

// Задание 12: параметры внешней и внутренней функций (ответ 2)
function test12(num) {
	function func(localNum) {
		num = 2;
	}

	func(num);
	console.log('Задание 12:', num);
}

test12(1); // 2

// Задание 13: параметры возвращаемой функции — func(2)(3)(4) = 9
function func13(num1) {
	return function(num2) {
		return function(num3) {
			return num1 + num2 + num3;
		};
	};
}

console.log('Задание 13:', func13(2)(3)(4)); // 9

// Задание 14: параметры возвращаемой функции — func(2)(3)(4)(5)() = [2, 3, 4, 5]
function func14(num1) {
	return function(num2) {
		return function(num3) {
			return function(num4) {
				return function() {
					return [num1, num2, num3, num4];
				};
			};
		};
	};
}

console.log('Задание 14:', func14(2)(3)(4)(5)()); // [2, 3, 4, 5]