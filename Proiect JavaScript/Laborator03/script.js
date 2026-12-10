const titlu = document.getElementById("titlu");
const primulParagraf = document.querySelector(".paragraf");
const toateParagrafele = document.querySelectorAll(".paragraf");
console.log(titlu.textContent); // "Bun venit!"
console.log(toateParagrafele.length); // 2

toateParagrafele.forEach(p => console.log(p.textContent));
titlu.textContent = "Salut JavaScript!";
titlu.innerHTML = "<em>Text Italic</em>";

titlu.style.color = "blue";
titlu.style.fontWeight = "bold";

titlu.classList.add("important");
titlu.classList.remove("important");
titlu.classList.toggle("highlight");
console.log(titlu.classList.contains("highlight")); // true

// Modificarea elemntului link
const link = document.getElementById("siteLink");
link.setAttribute("href", "https://www.example.com");
console.log(link.getAttribute("href")); // "https://www.example.com"
link.removeAttribute("target");

//Crearea si stergerea elemntelor 

const lista = document.createElement("ul");
const item = document.createElement("li");
item.textContent = "Primul element";
lista.append(item); // se adaugă în listă
document.body.append(lista); // lista se adaugă în pagină
// item.remove(); // elementul dispare din pagină

// Evenimente

const btnText = document.getElementById("btnText");
const textInitial = titlu.textContent; // retine textul de la inceput

btnText.addEventListener("click", () => {
    if (titlu.textContent === textInitial) {
        titlu.textContent = "Textul a fost modificat!";
    } else {
        titlu.textContent = textInitial; // revine la textul initial
    }
});

function schimbaCuloarea() {
    titlu.classList.toggle("highlight");
}
const btnCuloare = document.getElementById("btnCuloare");
btnCuloare.addEventListener("click", schimbaCuloarea); // corect

// input: se declanșează la fiecare modificare a textului
const campText = document.getElementById("campText");
const afisare = document.getElementById("afisare");
campText.addEventListener("input", (event) => {
    afisare.textContent = `Ai introdus: ${event.target.value}`;
});
// mouseover / mouseout
const box = document.getElementById("box");

//Exemplu complet: contor 

const valoare = document.getElementById("valoare");
let contor = 0;
function actualizeaza() {
    valoare.textContent = contor;
    valoare.classList.toggle("negativ", contor < 0);
}
document.getElementById("plus").addEventListener("click", () => {
    contor++;
    actualizeaza();
});
document.getElementById("minus").addEventListener("click", () => {
    contor--;
    actualizeaza();
});
document.getElementById("reset").addEventListener("click", () => {
    contor = 0;
    actualizeaza();
});

