// 135 - Tipuri de date JSON: Tipuri permise in JSON: string, number, object, array, boolean, null. Nu sunt permise: functii, date calendaristice (Date), undefined - stringify le omite sau le transforma.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const date = {
  text: "Ana",
  numar: 3.14,
  obiect: { a: 1 },
  tablou: [1, 2],
  // true = valoarea booleana adevarat
  adevarat: true,
  // null = valoare goala, setata intentionat
  nul: null
};
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// JSON = obiect pentru conversia intre text JSON si obiecte JavaScript
// .stringify(obiect) = transforma obiectul in text JSON
afiseazaRezultat(JSON.stringify(date));
// undefined = variabila fara valoare atribuita
// new = creeaza un obiect nou cu ajutorul unui constructor
// Date = obiect pentru lucrul cu date calendaristice si ore
const nepermise = { functie() {}, nedefinit: undefined, data: new Date(2025, 0, 1) };
afiseazaRezultat("Nepermise după stringify:", JSON.stringify(nepermise)); // functia si undefined dispar, Date devine text
