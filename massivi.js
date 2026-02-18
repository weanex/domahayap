//N1
let arr1 = [];
arr1[0] = 10;
arr1[1] = 20;
arr1[2] = 30;
console.log(arr1[2]);
console.log(arr1.length);
arr1.splice(1, 1);
arr1.forEach(el => console.log(el));


//N2
let countries = ["Россия", "США", "Китай"];
let population = [146, 331, 1441];

console.log("С помощью for со счётчиком:");
for (let i = 0; i < countries.length; i++) {
    console.log(`${countries[i]}: ${population[i]}`);
}

console.log("\nС помощью for...in:");
for (let i in countries) {
    console.log(`${countries[i]}: ${population[i]}`);
}

//N3

let arr3 = ["January", "February", "March", "April", "May", "June"];
let len = arr3.pop();
console.log(arr3.join(" "));
console.log(len);


//N4
let a = [1, 2, 3, 4, 5, 6, 7];
let t = a.slice(0, 3);
console.log(t);


//N5
let a1 = [1, 2, 3, 4, 5, 6, 7];
let d = a1.splice(1, 3);
console.log(a1);
console.log(d);


//N6
let arr6 = [1, 2, 3, 4, 5];
let reversed = arr6.slice().reverse();
console.log(reversed);


//N7
let arr7 = ['c', 5, 2, 'b', 3, 1, 4, 'a'];
arr7.sort((a, b) => {
    if (typeof a === 'number' && typeof b === 'number') return a - b;
    if (typeof a === 'number') return -1;
    if (typeof b === 'number') return 1;
    return a.toString().localeCompare(b.toString());
});
console.log(arr7);


//N8 
let arr8 = [1, 2, 3, 4, 5];
console.log(arr8.join('+'));

//N9
let arr9 = [1, 2, 5, 4, 6];
let arr10 = [8, 2, 5, 9, 5];
let merged = arr9.concat(arr10).sort((a, b) => a - b);
let mid = Math.floor(merged.length / 2);
let median = merged.length % 2 === 0 ? (merged[mid - 1] + merged[mid]) / 2 : merged[mid];
console.log(median);

//N10
let arr11 = [3, 5, 1, 7, 2, 9, 4];
let maxIndex = arr11.indexOf(Math.max(...arr11));
let minIndex = arr11.indexOf(Math.min(...arr11));
[arr11[maxIndex], arr11[minIndex]] = [arr11[minIndex], arr11[maxIndex]];
console.log(arr11);

//N12

let arr12 = [1, -2, 3, -4, 5, -6, 7, -8];
for (let i = 0; i < arr12.length; i++) {
    if (arr12[i] > 0 && i % 2 !== 0) arr12[i] *= 3;
    if (arr12[i] < 0 && i % 2 === 0) arr12[i] /= 5;
}
console.log(arr12);


//N15

let booksByAuthor = {
    "Пушкин": ["Евгений Онегин", "Капитанская дочка"],
    "Есенин": ["Черный человек", "Анна Снегина"],
    "Данцова": ["Ирония судьбы", "Любовь и прочее"]
};

for (let author in booksByAuthor) {
    console.log(`${author}: ${booksByAuthor[author].join(", ")}`);
}