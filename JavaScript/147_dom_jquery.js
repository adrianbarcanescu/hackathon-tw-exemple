// 147 - DOM - jQuery si JavaScript: Operatii DOM. jQuery: .remove(), .parent(), .append(), .empty(). JavaScript: remove(), parentNode, appendChild, innerHTML = "".

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const lista = document.getElementById("lista");
// function = defineste o functie (bloc de cod reutilizabil)
// adauga = numele functiei/metodei definite aici; in paranteze sunt parametrii
function adauga() {
  // $("#lista").append("<li>...</li>")
  // .createElement(tag) = creeaza un element HTML nou
  const li = document.createElement("li");
  // .textContent = textul din interiorul elementului
  // .children = colectia elementelor copil
  // .length = lungimea (numarul de caractere sau de elemente)
  li.textContent = "Element " + (lista.children.length + 1);
  // .appendChild(nod) = adauga nodul ca ultim copil
  lista.appendChild(li);
}
// stergePrimul = numele functiei/metodei definite aici; in paranteze sunt parametrii
function stergePrimul() {
  // if = executa blocul doar daca conditia este adevarata
  if (lista.children.length > 0) {
    // .remove() = elimina elementul / clasa
    lista.children[0].remove();
  }
} // $("#lista li:first").remove()
// goleste = numele functiei/metodei definite aici; in paranteze sunt parametrii
function goleste() {
  // .innerHTML = continutul HTML din interiorul elementului
  lista.innerHTML = "";
} // $("#lista").empty()
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .parentNode = nodul parinte
// .nodeName = numele nodului (tagul, cu litere mari)
afiseazaRezultat("Părintele listei:", lista.parentNode.nodeName); // $("#lista").parent()
