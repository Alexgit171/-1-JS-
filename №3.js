// Ладинский Александр Владимирович ЭФБО-14-24
const size = parseInt(prompt("Введите размер массива:"));
const arr = [];

// Заполнение массива
for (let i = 0; i < size; i++) {
    arr.push(parseFloat(prompt(`Введите элемент ${i + 1}:`)));
}

// Сумма квадратов
let sumOfSquares = 0;
for (let i = 0; i < arr.length; i++) {
    sumOfSquares += arr[i] * arr[i];
}

console.log("Массив:", arr);
console.log("Сумма квадратов элементов:", sumOfSquares);