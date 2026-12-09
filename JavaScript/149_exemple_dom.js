// 149 - Exemple DOM: Exemple DOM: document (titlu, URL, linkuri), elemente (schimbare text, atribute), stiluri si evenimente.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// document = obiectul care reprezinta pagina HTML (DOM)
// .title = titlul
afiseazaRezultat("document.title:", document.title);
// .links = colectia legaturilor din pagina
// .length = lungimea (numarul de caractere sau de elemente)
// .forms = colectia formularelor din pagina
afiseazaRezultat("Număr de linkuri:", document.links.length, "| formulare:", document.forms.length);
// const = declara o constanta (nu poate fi reatribuita)
// .getElementById(id) = cauta elementul cu id-ul dat
const img = document.getElementById("img");
// function = defineste o functie (bloc de cod reutilizabil)
// schimbaImg = numele functiei/metodei definite aici; in paranteze sunt parametrii
function schimbaImg() {
  // .src = adresa resursei
  // .includes(x) = true daca x se gaseste in tablou/text
  img.src = img.src.includes("pic_bulbon")
    ? "../assets/pic_bulboff.gif"
    : "../assets/pic_bulbon.gif";
}
document
  .getElementById("titlu")
  // .addEventListener(tip, functie) = ataseaza o functie care asculta evenimentul
  // .target = elementul pe care s-a produs evenimentul
  // .style = stilurile CSS inline ale elementului
  // .color = culoarea textului
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  .addEventListener("dblclick", e => (e.target.style.color = "crimson"));
