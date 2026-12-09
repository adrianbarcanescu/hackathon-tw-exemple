// 063 - Stocare web: localStorage pastreaza date fara data de expirare; sessionStorage pana la inchiderea tab-ului. Metode: setItem(cheie, valoare), getItem(cheie), removeItem(cheie). Valorile sunt siruri.

// function = defineste o functie (bloc de cod reutilizabil)
// numara = numele functiei/metodei definite aici; in paranteze sunt parametrii
function numara() {
  // Number(...) converteste sirul salvat in numar
  // localStorage = stocare in browser fara data de expirare
  // .setItem(cheie, valoare) = salveaza o valoare
  // Number(x) = converteste x in numar
  // .getItem(cheie) = citeste valoarea salvata
  // || = SAU logic
  localStorage.setItem("clicuri", Number(localStorage.getItem("clicuri") || 0) + 1);
  // sessionStorage = stocare in browser pana la inchiderea tab-ului
  sessionStorage.setItem("clicuri", Number(sessionStorage.getItem("clicuri") || 0) + 1);
  // afiseaza(...) = apeleaza functia afiseaza, definita in acest exemplu
  afiseaza();
}
// afiseaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function afiseaza() {
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .textContent = textul din interiorul elementului
  document.getElementById("local").textContent =
    "localStorage (rămâne după repornire): " + (localStorage.getItem("clicuri") || 0);
  document.getElementById("sesiune").textContent =
    "sessionStorage (doar acest tab): " + (sessionStorage.getItem("clicuri") || 0);
}
afiseaza();
