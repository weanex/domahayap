let matrix = [];
for (let i = 0; i < 5; i++) {
    matrix[i] = [];
    for (let j = 0; j < 5; j++) {
        matrix[i][j] = Math.floor(Math.random() * 20 - 5);
    }
}
console.log("Матрица:", matrix);
console.log("Элементы в интервале [-5;7]:");
for (let row of matrix) {
    for (let val of row) {
        if (val >= -5 && val <= 7) console.log(val);
    }
}