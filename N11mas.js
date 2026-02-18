function checkOrder(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] < arr[i + 1]) {
            console.log(`Первый нарушающий элемент на индексе ${i + 1}: ${arr[i + 1]}`);
            return;
        }
    }
    console.log(arr.reverse());
}
checkOrder([5, 4, 3, 2, 1]);
checkOrder([5, 4, 6, 2, 1]);