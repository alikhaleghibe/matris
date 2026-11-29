let numRaas = Number(window.prompt("تعداد راس هارا وارد کنید:"));
let path = [];
let allPaths = [];

var nameRaas = new Array();

for (let i = 0; i < numRaas; i++) {
    nameRaas[i] = window.prompt("نام راس " + (i + 1) + " را وارد کنید:");
}


var matris = [];

for (let j = 0; j < numRaas; j++) {

    matris[j] = [];

    for (let q = 0; q < numRaas; q++) {

        matris[j][q] = Number(prompt("آیا یالی بین " + nameRaas[j] + " و " + nameRaas[q] + " هست؟ (1 یا 0)"));
    }
}

let start = prompt("راس شروع را وارد کنید:");

let end = prompt("راس پایان را وارد کنید:");


let startIndex = nameRaas.indexOf(start);

let endIndex = nameRaas.indexOf(end);

search(startIndex);

allPaths.forEach(function (p) {

    let letters = p.map(function (index) {
        return nameRaas[index];
    });

    console.log(letters.join(" -> "));

});

function search(current) {

    path.push(current);

    if (current === endIndex) {

        allPaths.push([...path]);

    } else {

        for (let i = 0; i < numRaas; i++) {

            if (matris[current][i] === 1 && !path.includes(i)) {

                search(i);

            }

        }

    }

    path.pop();
}

var main = document.createElement("div");
var body = document.querySelector("center");

allPaths.forEach(element => {

    let letters = element.map(index => nameRaas[index]);

    let p = document.createElement("p");

    p.textContent = letters.join(" - ");

    main.appendChild(p);

});

body.appendChild(main);