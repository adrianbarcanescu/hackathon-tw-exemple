// 112 - Ferestre popup: Ferestre de dialog: alert() (mesaj), confirm() (OK/Anulare -> true/false), prompt() (cere un text). Blocheaza pagina pana la raspuns.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// alerta = numele functiei/metodei definite aici; in paranteze sunt parametrii
function alerta() {
  // alert(text) = afiseaza o fereastra de alerta
  alert("Acesta este un mesaj!\nPe două rânduri.");
}
// confirma = numele functiei/metodei definite aici; in paranteze sunt parametrii
function confirma() {
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  // confirm(text) = fereastra cu OK/Anuleaza; intoarce true sau false
  // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
  afiseazaRezultat(confirm("Ești sigur?") ? "Ai apăsat OK" : "Ai apăsat Anulare");
}
// intreaba = numele functiei/metodei definite aici; in paranteze sunt parametrii
function intreaba() {
  // const = declara o constanta (nu poate fi reatribuita)
  // prompt(text, implicit) = fereastra care cere un text utilizatorului
  const nume = prompt("Cum te numești?", "Ana");
  // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
  // null = valoare goala, setata intentionat
  // === = egalitate stricta (aceeasi valoare si acelasi tip)
  // || = SAU logic
  afiseazaRezultat(nume === null || nume === "" ? "Niciun nume introdus" : `Salut, ${nume}!`);
}
