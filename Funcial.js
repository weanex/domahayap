//N1
function subtractAndShow(a, b) {
    console.log(`Разность: ${a - b}`);
}
subtractAndShow(10, 4);

// Способ 2
function subtract(a, b) {
    return a - b;
}
let result = subtract(10, 4);
console.log(`Разность: ${result}`);


//N2
function greetByAge(age) {
    if (age < 18) {
        console.log('Привет, малыш!');
    } else {
        console.log('Здравствуйте, юноша!');
    }
}
greetByAge(16);


//N3
function maxOfThree(a, b, c) {
    return Math.max(a, b, c);
}
console.log(maxOfThree(5, 12, 7));


//N4
let variable = "Глобальная переменная";
function f() {
    let variable = "Локальная переменная";
    console.log(variable);
}
f();
console.log(variable);

// Потому что внутри функции  variable создаётся заново 

//N5
function u(x, y, z) {
    let max1 = Math.max(x, y);
    let max2 = Math.max(x + y, z);
    let denominator = Math.pow(Math.max(0.5, x + z), 2);
    return (max1 + max2) / denominator;
}
console.log(u(1, 2, 3));


//N7

function sequenceN(n) {
    if (n === 1) return 1;
    let sum = 0;
    for (let i = 1; i < n; i++) {
        sum += sequenceN(i);
    }
    return Math.sin(sum);
}
console.log(sequenceN(5));