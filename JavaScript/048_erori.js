// 048 - Erori JavaScript: try { cod } catch (eroare) { tratare } finally { mereu }. throw creeaza erori proprii; obiectul eroare are name si message.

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
  // .value = valoarea campului / elementului
  const x = document.getElementById("nr").value;
  const msg = document.getElementById("msg");
  // try = bloc de cod testat pentru erori
  try {
    // if = executa blocul doar daca conditia este adevarata
    // .trim() = elimina spatiile de la inceput si sfarsit
    // throw = arunca (genereaza) o eroare proprie
    // new = creeaza un obiect nou cu ajutorul unui constructor
    // Error = obiect eroare (are name si message)
    // === = egalitate stricta (aceeasi valoare si acelasi tip)
    if (x.trim() === "") throw new Error("câmpul e gol");
    // isNaN(x) = verifica daca x nu este un numar
    // TypeError = eroare de tip (operatie pe un tip nepotrivit)
    if (isNaN(x)) throw new TypeError("nu este un număr");
    // RangeError = eroare de interval (numar in afara limitelor)
    if (x < 5) throw new RangeError("prea mic");
    if (x > 10) throw new RangeError("prea mare");
    // .textContent = textul din interiorul elementului
    msg.textContent = "Valoare corectă!";
  // catch = bloc care trateaza eroarea aparuta in try
  } catch (err) {
    // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
    // .name = numele
    // .message = mesajul erorii
    msg.textContent = `Eroare (${err.name}): ${err.message}`;
  // finally = bloc executat oricum, dupa try si catch
  } finally {
    document.getElementById("nr").value = "";
  }
}
try {
  nedefinita();
} catch (e) {
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  afiseazaRezultat(e.name + ":", e.message);
}
