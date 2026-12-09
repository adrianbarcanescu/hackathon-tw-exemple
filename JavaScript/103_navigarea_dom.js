// 103 - Navigarea in DOM: Navigarea intre noduri: parentNode, childNodes, firstChild, lastChild, nextSibling, previousSibling (si children = doar elementele copil). Textul unui element este si el un nod (nodeType 3).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const titlu = document.getElementById("titlu");
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .nodeName = numele nodului (tagul, cu litere mari)
// .nodeType = tipul nodului (1 = element, 3 = text)
afiseazaRezultat("nodeName:", titlu.nodeName, "| nodeType:", titlu.nodeType);
// .firstChild = primul nod copil
// .nodeValue = valoarea nodului (textul, pentru noduri text)
afiseazaRezultat("firstChild.nodeValue:", titlu.firstChild.nodeValue);
// .parentNode = nodul parinte
// .id = identificatorul elementului
afiseazaRezultat("parentNode:", titlu.parentNode.id);
// .nextSibling = urmatorul nod frate
afiseazaRezultat("nextSibling (nodul urmator):", titlu.nextSibling.nodeName);
const lista = document.getElementById("lista");
afiseazaRezultat(
  "childNodes (include text):",
  // .childNodes = lista tuturor nodurilor copil
  // .length = lungimea (numarul de caractere sau de elemente)
  lista.childNodes.length,
  "| children:",
  // .children = colectia elementelor copil
  lista.children.length
);
afiseazaRezultat(
  "children[0]:",
  // .textContent = textul din interiorul elementului
  lista.children[0].textContent,
  "| ultimul copil element:",
  lista.children[lista.children.length - 1].textContent
);
