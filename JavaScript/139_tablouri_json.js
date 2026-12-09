// 139 - Tablouri JSON: Tablouri JSON: liste de valori intre [ ], care pot fi si in interiorul obiectelor. Se acceseaza prin index si se parcurg cu for...of sau metode de tablou.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// JSON = obiect pentru conversia intre text JSON si obiecte JavaScript
// .parse(text) = transforma textul (JSON sau data) intr-o valoare
const obj = JSON.parse('{"nume":"Ion", "masini":["Ford", "BMW", "Fiat"]}');
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .masini = proprietate a obiectului
afiseazaRezultat("Prima mașină:", obj.masini[0]);
// for = bucla care repeta un bloc de cod
// of = parcurge valorile unui obiect iterabil in for...of
for (const m of obj.masini) afiseazaRezultat("  -", m);
obj.masini[1] = "Dacia";
// .join(separator) = uneste elementele tabloului intr-un text
afiseazaRezultat("Modificat:", obj.masini.join(", "));
// tablou de obiecte
const echipe = JSON.parse('[{"n":"A","p":3},{"n":"B","p":7}]');
// .sort() = sorteaza tabloul (ca text, daca nu primeste functie de comparare)
// .p = proprietate a obiectului
// .n = proprietate a obiectului
// => = functie sageata (arrow function): (parametri) => corpul functiei
afiseazaRezultat("Cea mai bună echipă:", echipe.sort((a, b) => b.p - a.p)[0].n);
