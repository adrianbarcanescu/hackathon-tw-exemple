// 134 - JSON comparat cu XML: Aceleasi date in JSON si in XML. JSON este mai scurt, nu are etichete de inchidere, suporta tablouri si se transforma direct in obiect JavaScript; XML trebuie parcurs cu un parser DOM.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const json = '{"angajati":[{"prenume":"Ion"},{"prenume":"Ana"}]}';
const xml =
  "<angajati><angajat><prenume>Ion</prenume></angajat><angajat><prenume>Ana</prenume></angajat></angajati>";
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .length = lungimea (numarul de caractere sau de elemente)
afiseazaRezultat("Lungime JSON:", json.length, "| Lungime XML:", xml.length);
// JSON: o singura linie
afiseazaRezultat(
  "Din JSON:",
  // JSON = obiect pentru conversia intre text JSON si obiecte JavaScript
  // .parse(text) = transforma textul (JSON sau data) intr-o valoare
  // .angajati = proprietate a obiectului
  // .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
  // .prenume = proprietate a obiectului
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  JSON.parse(json).angajati.map(a => a.prenume)
);
// XML: parser + parcurgere DOM
// new = creeaza un obiect nou cu ajutorul unui constructor
// DOMParser = transforma un text XML/HTML intr-un document
// ATENTIE (D-03): DOMParser nu apare in documentatia incarcata; se cere documentatia aferenta
// .parseFromString(text, tip) = transforma textul in document
// ATENTIE (D-03): .parseFromString nu apare in documentatia incarcata; se cere documentatia
// aferenta
const doc = new DOMParser().parseFromString(xml, "text/xml");
afiseazaRezultat(
  "Din XML:",
  // .doc = proprietate/metoda definita in acest exemplu
  // .getElementsByTagName(tag) = toate elementele cu acel tag
  // .textContent = textul din interiorul elementului
  // ... = operatorul spread/rest: desface un tablou/obiect in elemente sau aduna argumentele
  // intr-un tablou
  [...doc.getElementsByTagName("prenume")].map(p => p.textContent)
);
