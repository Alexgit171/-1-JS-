// Ладинский Александр Владимирович ЭФБО-14-24
const num1 = parseFloat(prompt("Введите первое число:"));
const num2 = parseFloat(prompt("Введите второе число:"));

if (num1 > 0 && num2 > 0) {
    const average = (num1 + num2) / 2;
    alert(`Среднее арифметическое: ${average}`);
} else {
    alert("Оба числа должны быть положительными.");
}