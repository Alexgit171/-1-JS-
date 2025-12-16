// Ладинский Александр Владимирович ЭФБО-14-24
function countStringsLongerThanThree(strings) {
    let count = 0;
    for (let i = 0; i < strings.length; i++) {
        if (strings[i].length > 3) {
            count++;
        }
    }
    return count;
}

// Пример использования
const strings = ["hi", "bye", "world", "js", "programming"];
console.log(`Количество строк длиннее 3: ${countStringsLongerThanThree(strings)}`);