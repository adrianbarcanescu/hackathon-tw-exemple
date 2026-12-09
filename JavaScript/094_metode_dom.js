// 094 - Metode DOM: Metodele DOM sunt actiuni (getElementById, querySelector, appendChild...), proprietatile sunt valori (innerHTML, textContent, id...).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const p = document.getElementById("demo"); // metoda
// .innerHTML = continutul HTML din interiorul elementului
p.innerHTML = "Text setat cu <b>innerHTML</b>"; // proprietate
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .textContent = textul din interiorul elementului
afiseazaRezultat("textContent:", p.textContent);
// .id = identificatorul elementului
// .nodeName = numele nodului (tagul, cu litere mari)
afiseazaRezultat("id:", p.id, "| nodeName:", p.nodeName);
// .createElement(tag) = creeaza un element HTML nou
const nou = document.createElement("p"); // metoda: creeaza element
nou.textContent = "Paragraf adăugat cu appendChild";
// .body = elementul <body>
// .insertBefore(nou, existent) = insereaza inaintea nodului existent
document.body.insertBefore(nou, document.getElementById("out"));
