// 003 - Unde se scrie JavaScript: Codul se pune in <script>, in <head> sau <body> (recomandat la final de body ori cu defer), sau intr-un fisier extern: <script src="fisier.js"></script>.

// Acest script este la finalul lui <body>, deci elementele de mai sus exista deja
// function = defineste o functie (bloc de cod reutilizabil)
// functiaMea = numele functiei/metodei definite aici; in paranteze sunt parametrii
function functiaMea() {
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .innerHTML = continutul HTML din interiorul elementului
  document.getElementById("demo").innerHTML = "Paragraf schimbat.";
}
// Varianta externa: un tag script cu src="script.js" si defer, pus in head
