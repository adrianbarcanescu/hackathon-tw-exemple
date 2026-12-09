// 132 - Introducere in JSON: JSON (JavaScript Object Notation) este un format text pentru stocarea si transportul datelor. Este independent de limbaj; in JavaScript se converteste cu JSON.parse() si JSON.stringify().

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const text = '{"nume":"Ana", "varsta":25, "oras":"Iași"}'; // date primite ca text
// JSON = obiect pentru conversia intre text JSON si obiecte JavaScript
// .parse(text) = transforma textul (JSON sau data) intr-o valoare
const obiect = JSON.parse(text); // text -> obiect
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .nume = proprietate a obiectului
// .varsta = proprietate a obiectului
afiseazaRezultat("Nume:", obiect.nume, "| Vârstă:", obiect.varsta);
// ++ / -- = creste / scade valoarea cu 1
obiect.varsta++;
// .stringify(obiect) = transforma obiectul in text JSON
afiseazaRezultat("Înapoi în text:", JSON.stringify(obiect)); // obiect -> text
