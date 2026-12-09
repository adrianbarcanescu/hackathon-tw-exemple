// 138 - Obiecte JSON: Un obiect JSON este text; dupa parse devine obiect JavaScript. Acces cu punct sau paranteze, parcurgere cu for...in, modificare si stergere de proprietati.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// JSON = obiect pentru conversia intre text JSON si obiecte JavaScript
// .parse(text) = transforma textul (JSON sau data) intr-o valoare
const obj = JSON.parse('{"nume":"Ion", "varsta":30, "masina":null}');
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .nume = proprietate/metoda definita in acest exemplu
afiseazaRezultat("obj.nume:", obj.nume, '| obj["varsta"]:', obj["varsta"]);
// `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
// for = bucla care repeta un bloc de cod
// in = verifica daca o proprietate exista in obiect / parcurge cheile in for...in
for (const cheie in obj) afiseazaRezultat(`  ${cheie} = ${obj[cheie]}`);
// .masina = proprietate/metoda definita in acest exemplu
obj.masina = "Dacia";
// delete = sterge o proprietate dintr-un obiect
// .varsta = proprietate a obiectului
delete obj.varsta;
// .stringify(obiect) = transforma obiectul in text JSON
afiseazaRezultat("Modificat:", JSON.stringify(obj));
