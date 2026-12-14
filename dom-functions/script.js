// Функции, которым передаются DOM-элементы и группы элементов.
function appendText(element, text) { element.textContent += text; }
function setValue(input, value) { input.value = value; }
function setAttr(element, name, value) { element.setAttribute(name, value); }
function appendToList(elements, list) {
  elements.forEach(element => { const li = document.createElement('li'); li.textContent = element.textContent; list.append(li); });
}
const title = document.querySelector('#title');
const input = document.querySelector('#value');
const list = document.querySelector('#result');
appendText(title, ' + изменено');
setValue(input, 'Значение установлено функцией');
setAttr(title, 'data-ready', 'true');
appendToList(document.querySelectorAll('.source'), list);

