// 116 - API de validare: Constraint Validation API: checkValidity(), validity (valueMissing, rangeOverflow, typeMismatch...), validationMessage si setCustomValidity() pentru mesaje proprii.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// verifica = numele functiei/metodei definite aici; in paranteze sunt parametrii
function verifica() {
  // const = declara o constanta (nu poate fi reatribuita)
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  const inp = document.getElementById("nr");
  // .setCustomValidity(mesaj) = seteaza un mesaj de validare propriu
  inp.setCustomValidity("");
  // if = executa blocul doar daca conditia este adevarata
  // .validity = starea de validare a campului
  // .rangeOverflow = true daca valoarea depaseste maximul
  if (inp.validity.rangeOverflow) inp.setCustomValidity("Valoarea este prea mare (max 100)");
  // .valueMissing = true daca un camp obligatoriu este gol
  if (inp.validity.valueMissing) inp.setCustomValidity("Introdu un număr");
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  afiseazaRezultat(
    // .checkValidity() = true daca valoarea campului este valida
    // .value = valoarea campului / elementului
    // .validationMessage = mesajul de validare al browserului
    // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
    inp.checkValidity() ? "Valid: " + inp.value : "Invalid: " + inp.validationMessage
  );
}
