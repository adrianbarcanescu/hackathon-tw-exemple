// 055 - JSON in JavaScript: JSON (JavaScript Object Notation) este un format text pentru date. JSON.parse(text) -> obiect JavaScript; JSON.stringify(obiect) -> text JSON.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const text = '{"angajati":[{"prenume":"Ion","nume":"Pop"},{"prenume":"Ana","nume":"Rus"}]}';
// JSON = obiect pentru conversia intre text JSON si obiecte JavaScript
// .parse(text) = transforma textul (JSON sau data) intr-o valoare
const obj = JSON.parse(text);
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .angajati = proprietate a obiectului
// .prenume = proprietate a obiectului
// .nume = proprietate/metoda definita in acest exemplu
afiseazaRezultat("Al doilea angajat:", obj.angajati[1].prenume, obj.angajati[1].nume);
// .stringify(obiect) = transforma obiectul in text JSON
const inapoi = JSON.stringify({ nume: "Ion", varsta: 30, oras: "Iași" });
afiseazaRezultat("stringify:", inapoi);
// null = valoare goala, setata intentionat
afiseazaRezultat("formatat:\n" + JSON.stringify(obj, null, 2));
