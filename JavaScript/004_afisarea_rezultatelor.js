// 004 - Afisarea rezultatelor: Moduri de afisare: innerHTML (in element), document.write() (doar la incarcare), window.alert() (fereastra), console.log() (consola browserului, F12).

// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
// .innerHTML = continutul HTML din interiorul elementului
document.getElementById("demo").innerHTML = 5 + 6; // in pagina
// console = consola browserului (se deschide cu F12)
// .log(...) = scrie valori in consola
console.log("Rezultat în consolă:", 5 + 6); // deschide consola cu F12
// function = defineste o functie (bloc de cod reutilizabil)
// alerta = numele functiei/metodei definite aici; in paranteze sunt parametrii
function alerta() {
  // window = obiectul fereastra browserului (obiectul global)
  // .alert(text) = afiseaza o fereastra de alerta
  window.alert(5 + 6);
} // fereastra de alerta
