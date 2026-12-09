// 104 - Noduri DOM: Creare si manipulare de noduri: createElement, createTextNode, appendChild, append, insertBefore, remove, removeChild, replaceChild.

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const div = document.getElementById("div1");
// function = defineste o functie (bloc de cod reutilizabil)
// adauga = numele functiei/metodei definite aici; in paranteze sunt parametrii
function adauga() {
  // .createElement(tag) = creeaza un element HTML nou
  const p = document.createElement("p");
  // .appendChild(nod) = adauga nodul ca ultim copil
  // .createTextNode(text) = creeaza un nod text
  // .children = colectia elementelor copil
  // .length = lungimea (numarul de caractere sau de elemente)
  p.appendChild(document.createTextNode("Paragraf nou " + (div.children.length + 1)));
  div.appendChild(p);
}
// insereazaPrimul = numele functiei/metodei definite aici; in paranteze sunt parametrii
function insereazaPrimul() {
  const p = document.createElement("p");
  // .textContent = textul din interiorul elementului
  p.textContent = "Inserat la început";
  // .insertBefore(nou, existent) = insereaza inaintea nodului existent
  // .firstChild = primul nod copil
  div.insertBefore(p, div.firstChild);
}
// stergeUltimul = numele functiei/metodei definite aici; in paranteze sunt parametrii
function stergeUltimul() {
  // if = executa blocul doar daca conditia este adevarata
  if (div.children.length > 0) {
    // .remove() = elimina elementul / clasa
    div.children[div.children.length - 1].remove();
  }
}
// inlocuiestePrimul = numele functiei/metodei definite aici; in paranteze sunt parametrii
function inlocuiestePrimul() {
  const nou = document.createElement("p");
  nou.textContent = "Înlocuit!";
  // .replaceChild(nou, vechi) = inlocuieste un copil
  if (div.children.length > 0) div.replaceChild(nou, div.children[0]);
}
