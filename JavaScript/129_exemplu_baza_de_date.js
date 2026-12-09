// 129 - Exemplu AJAX cu baza de date: Selectezi un client dintr-o lista -> cerere AJAX (getcustomer.php?q=ID) -> serverul interogheaza baza de date si intoarce un tabel. Aici "baza de date" este un obiect JavaScript, iar raspunsul este simulat.

// const = declara o constanta (nu poate fi reatribuita)
const bazaDeDate = {
  ALFKI: {
    Companie: "Alfreds Futterkiste",
    Contact: "Maria Anders",
    Oraș: "Berlin",
    Țară: "Germania"
  },
  NORTS: {
    Companie: "North/South",
    Contact: "Simon Crowther",
    Oraș: "Londra",
    Țară: "Marea Britanie"
  },
  WOLZA: {
    Companie: "Wolski Zajazd",
    Contact: "Zbyszek Piestrzeniewicz",
    Oraș: "Varșovia",
    Țară: "Polonia"
  }
};
// echivalentul SQL pe server: SELECT * FROM customers WHERE CustomerID = ?
// function = defineste o functie (bloc de cod reutilizabil)
// arataClient = numele functiei/metodei definite aici; in paranteze sunt parametrii
function arataClient(id) {
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  const tinta = document.getElementById("info");
  // if = executa blocul doar daca conditia este adevarata
  if (!id) {
    // .innerHTML = continutul HTML din interiorul elementului
    tinta.innerHTML = "";
    // return = intoarce rezultatul functiei si o opreste
    return;
  }
  // setTimeout(functie, ms) = ruleaza functia o singura data, dupa ms milisecunde
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  setTimeout(() => {
    const rand = bazaDeDate[id];
    tinta.innerHTML =
      "<table>" +
      // Object = constructorul de baza al obiectelor; are metode utile (keys, values etc.)
      // .entries() = perechile [cheie, valoare]
      Object.entries(rand)
        // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
        // .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
        .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
        // .join(separator) = uneste elementele tabloului intr-un text
        .join("") +
      "</table>";
  }, 200);
}
