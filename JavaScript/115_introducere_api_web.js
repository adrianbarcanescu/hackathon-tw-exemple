// 115 - Introducere in API-uri web: Un API (Application Programming Interface) web ofera functionalitati ale browserului sau ale unor servicii: Geolocation, Storage, Fetch, Clipboard, Notifications etc. Exemplu: Clipboard API si Vibration API.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// async = functia lucreaza asincron si intoarce un Promise
// function = defineste o functie (bloc de cod reutilizabil)
// copiaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
async function copiaza() {
  // try = bloc de cod testat pentru erori
  try {
    // await = asteapta rezultatul unui Promise
    // navigator = informatii despre browser
    // .clipboard = acces la memoria clipboard
    // ATENTIE (D-03): .clipboard nu apare in documentatia incarcata; se cere documentatia aferenta
    // .writeText(text) = copiaza textul in clipboard
    // ATENTIE (D-03): .writeText nu apare in documentatia incarcata; se cere documentatia aferenta
    // document = obiectul care reprezinta pagina HTML (DOM)
    // .getElementById(id) = cauta elementul cu id-ul dat
    // .value = valoarea campului / elementului
    await navigator.clipboard.writeText(document.getElementById("text").value);
    // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
    // fisierului)
    afiseazaRezultat("Text copiat în clipboard");
  // catch = bloc care trateaza eroarea aparuta in try
  } catch (e) {
    // .message = mesajul erorii
    afiseazaRezultat("Clipboard indisponibil:", e.message);
  }
}
// vibreaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function vibreaza() {
  afiseazaRezultat(
    "vibrate:",
    // in = verifica daca o proprietate exista in obiect / parcurge cheile in for...in
    // .vibrate(ms) = face dispozitivul sa vibreze
    // ATENTIE (D-03): .vibrate nu apare in documentatia incarcata; se cere documentatia aferenta
    // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
    "vibrate" in navigator ? navigator.vibrate(200) : "nesuportat pe acest dispozitiv"
  );
}
afiseazaRezultat(
  "API-uri disponibile:",
  // .filter(f) = tablou nou doar cu elementele pentru care f intoarce true
  // .join(separator) = uneste elementele tabloului intr-un text
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  ["geolocation", "clipboard", "serviceWorker", "storage"].filter(a => a in navigator).join(", ")
);
