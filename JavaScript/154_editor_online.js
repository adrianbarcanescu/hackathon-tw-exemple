// 154 - Editor online: Un mini-editor online: scrii HTML, CSS si JavaScript intr-o zona de text, iar rezultatul se afiseaza intr-un iframe prin atributul srcdoc. Apasa "Ruleaza" sau Ctrl+Enter.

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const editor = document.getElementById("cod");
const rezultat = document.getElementById("rezultat");
// function = defineste o functie (bloc de cod reutilizabil)
// ruleaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function ruleaza() {
  // .srcdoc = codul HTML afisat in iframe
  // .value = valoarea campului / elementului
  rezultat.srcdoc = editor.value;
} // pagina rezultata se incarca din text
// ruleaza(...) = apeleaza functia ruleaza, definita in acest exemplu
ruleaza();
