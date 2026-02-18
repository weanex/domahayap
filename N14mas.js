let M = 3, N = 4;
let mat = [];
for (let i = 0; i < M; i++) {
    mat[i] = [];
    for (let j = 0; j < N; j++) {
        mat[i][j] = Math.floor(Math.random() * 10);
    }
}
console.log("Матрица:", mat);

let sumMax = 0;
for (let i = 0; i < M; i++) {
    sumMax += Math.max(...mat[i]);
}

let prodMin = 1;
for (let j = 0; j < N; j++) {
    let min = mat[0][j];
    for (let i = 1; i < M; i++) {
        if (mat[i][j] < min) min = mat[i][j];
    }
    prodMin *= min;
}
console.log("Сумма максимумов строк:", sumMax);
console.log("Произведение минимумов столбцов:", prodMin);