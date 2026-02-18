function perimeter(...coords) {
    if (coords.length % 2 !== 0 || coords.length < 6) {
        console.log("Ошибка: нужны пары координат");
        return;
    }
    let sum = 0;
    let n = coords.length / 2;
    for (let i = 0; i < n; i++) {
        let x1 = coords[i * 2];
        let y1 = coords[i * 2 + 1];
        let x2 = coords[((i + 1) % n) * 2];
        let y2 = coords[((i + 1) % n) * 2 + 1];
        sum += Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    }
    return sum;
}
console.log(perimeter(0, 0, 0, 1, 1, 1, 1, 0));