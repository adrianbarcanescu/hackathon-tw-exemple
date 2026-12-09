// 021 - Sabloane literale (template literals): Sabloanele folosesc backtick (`): permit text pe mai multe linii si interpolare cu ${expresie}.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const prenume = "Ion",
  nume = "Pop";
// `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat(`Bun venit, ${prenume} ${nume}!`);

const pret = 10,
  tva = 0.19;
// .toFixed(n) = numarul ca text, cu n zecimale
afiseazaRezultat(`Total: ${(pret * (1 + tva)).toFixed(2)} lei`);

const multi = `Linia 1
    Linia 2`;
afiseazaRezultat(multi);

// Generare de HTML dintr-un tablou
const fructe = ["Măr", "Pară", "Prună"];
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
// .innerHTML = continutul HTML din interiorul elementului
document.getElementById("lista").innerHTML =
  // .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
  // .join(separator) = uneste elementele tabloului intr-un text
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  `<ul>${fructe.map(f => `<li>${f}</li>`).join("")}</ul>`;
