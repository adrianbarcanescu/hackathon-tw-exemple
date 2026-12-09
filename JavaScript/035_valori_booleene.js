// 035 - Valori booleene: Boolean: true sau false. Boolean(valoare) arata daca o valoare este "truthy" sau "falsy". Falsy: 0, -0, "", null, undefined, NaN, false. Restul sunt truthy.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat("10 > 9:", 10 > 9);
// const = declara o constanta (nu poate fi reatribuita)
const teste = [
  [100, "100"],
  ["Ion", '"Ion"'],
  ["false", '"false"'],
  [[], "[]"],
  [{}, "{}"],
  [0, "0"],
  ["", '""'],
  // null = valoare goala, setata intentionat
  [null, "null"],
  // undefined = variabila fara valoare atribuita
  [undefined, "undefined"],
  // NaN = Not a Number, rezultatul unei operatii numerice invalide
  [NaN, "NaN"],
  // false = valoarea booleana fals
  [false, "false"]
];
// `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
// for = bucla care repeta un bloc de cod
// of = parcurge valorile unui obiect iterabil in for...of
// Boolean(x) = converteste x in true/false
for (const [valoare, text] of teste) afiseazaRezultat(`Boolean(${text}) =`, Boolean(valoare));
