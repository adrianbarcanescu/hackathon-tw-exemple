// 133 - Sintaxa JSON: Reguli JSON: datele sunt perechi "cheie": valoare, separate prin virgula; obiectele in { }, tablourile in [ ]. Cheile se scriu OBLIGATORIU intre ghilimele duble; nu sunt permise comentarii sau virgule finale.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const valid = '{"angajati":[{"prenume":"Ion","nume":"Pop"},{"prenume":"Ana","nume":"Ionescu"}]}';
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// JSON = obiect pentru conversia intre text JSON si obiecte JavaScript
// .parse(text) = transforma textul (JSON sau data) intr-o valoare
// .angajati = proprietate a obiectului
// .prenume = proprietate a obiectului
afiseazaRezultat("Valid:", JSON.parse(valid).angajati[1].prenume);
const invalide = ["{nume:'Ion'}", '{"a":1,}', '{"a":undefined}'];
// for = bucla care repeta un bloc de cod
// of = parcurge valorile unui obiect iterabil in for...of
for (const t of invalide) {
  // try = bloc de cod testat pentru erori
  try {
    JSON.parse(t);
  // catch = bloc care trateaza eroarea aparuta in try
  } catch (e) {
    // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
    // .name = numele
    afiseazaRezultat(`Invalid ${t} →`, e.name);
  }
}
