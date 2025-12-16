// Ладинский Александр Владимирович ЭФБО-14-24
function countEvenElements(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            count++;
        }
    }
    return count;
}

// Пример использования
const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(`Количество четных элементов: ${countEvenElements(array)}`);