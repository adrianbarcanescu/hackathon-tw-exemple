const titlu = document.getElementById("titlu");
const primulParagraf = document.querySelector(".paragraf");
const toateParagrafele = document.querySelectorAll(".paragraf");
console.log(titlu.textContent); // "Bun venit!"
console.log(toateParagrafele.length); // 2

toateParagrafele.forEach(p => console.log(p.textContent));
titlu.textContent = "Salut JavaScript!";
titlu.innerHTML="<em>Text Italic</em>";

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
item.remove(); // elementul dispare din pagină