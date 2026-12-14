// Деструктуризация: решения заданий из раздела учебника.
const employee = ['John', 'Smit', 'development', 'programmer', 2000];
const [name, surname, department, position, salary] = employee;
console.log({ name, surname, department, position, salary });
const [, , department2, position2] = employee;
const [name2, surname2, ...info] = employee;
console.log(department2, position2, name2, surname2, info);
const shortEmployee = ['John', 'Smit', 'development'];
const [n3, s3, d3, p3 = 'trainee'] = shortEmployee;
console.log(n3, s3, d3, p3);
const options = { color: 'red', width: 400, height: 500 };
const { color, width, height } = options;
console.log(color, width, height);
const { color: c = 'black', width: w, height: h } = { width: 400, height: 500 };
console.log(c, w, h);
function showOptions({ color = 'black', width, height }) { console.log(color, width, height); }
showOptions({ color: 'blue', width: 300, height: 200 });
function getEmployee() { return ['Ann', 'Green', 'testing', 'tester', 1800]; }
const [employeeName, employeeSurname, employeeDepartment, employeePosition, employeeSalary] = getEmployee();
console.log(employeeName, employeeSurname, employeeDepartment, employeePosition, employeeSalary);
const person = { name: 'Alex', hired: [2024, 5, 15] };
const { name: personName, hired: [year, month, day] } = person;
console.log(personName, year, month, day);

