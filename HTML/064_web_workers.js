// 064 - Web Workers: Un Web Worker ruleaza JavaScript in fundal, fara sa blocheze pagina. Comunicarea se face prin postMessage() si evenimentul message. Aici codul worker-ului este creat dintr-un Blob, ca exemplul sa mearga si deschis direct din fisier.

// Codul worker-ului (de obicei intr-un fisier separat, ex. demo_workers.js)
// `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
// const = declara o constanta (nu poate fi reatribuita)
const codWorker = `
      let i = 0;
      setInterval(() => postMessage(++i), 500);   // trimite un mesaj la fiecare 0,5 s
    `;
// let = declara o variabila vizibila doar in blocul { } curent
let w;
// function = defineste o functie (bloc de cod reutilizabil)
// porneste = numele functiei/metodei definite aici; in paranteze sunt parametrii
function porneste() {
  // if = executa blocul doar daca conditia este adevarata
  // return = intoarce rezultatul functiei si o opreste
  if (w) return;
  // URL = obiect pentru lucrul cu adrese web
  // .createObjectURL(blob) = adresa temporara pentru un Blob
  // ATENTIE (D-03): .createObjectURL nu apare in documentatia incarcata; se cere documentatia
  // aferenta
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // Blob = bloc de date (fisier in memorie)
  // ATENTIE (D-03): Blob nu apare in documentatia incarcata; se cere documentatia aferenta
  const url = URL.createObjectURL(new Blob([codWorker], { type: "text/javascript" }));
  // Worker = ruleaza cod JavaScript in fundal (Web Worker)
  w = new Worker(url);
  // .onmessage = functia rulata la primirea unui mesaj
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .value = valoarea campului / elementului
  // .data = datele primite
  // => = functie sageata (arrow function): (parametri) => corpul functiei
  w.onmessage = e => (document.getElementById("rez").value = e.data); // primeste datele
}
// opreste = numele functiei/metodei definite aici; in paranteze sunt parametrii
function opreste() {
  if (w) {
    // .terminate() = opreste worker-ul
    w.terminate();
    // undefined = variabila fara valoare atribuita
    w = undefined;
  }
}
