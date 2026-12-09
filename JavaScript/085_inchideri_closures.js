// 085 - Inchideri (closures): O closure este o functie care "tine minte" variabilele din domeniul in care a fost creata, chiar dupa ce acel domeniu s-a incheiat. Permite variabile private.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// creeazaContor = numele functiei/metodei definite aici; in paranteze sunt parametrii
function creeazaContor() {
  // let = declara o variabila vizibila doar in blocul { } curent
  let numar = 0; // privat: accesibil doar prin functiile de mai jos
  // return = intoarce rezultatul functiei si o opreste
  return {
    // => = functie sageata (arrow function): (parametri) => corpul functiei
    // ++ / -- = creste / scade valoarea cu 1
    creste: () => ++numar,
    reseteaza: () => (numar = 0)
  };
}
// const = declara o constanta (nu poate fi reatribuita)
// creeazaContor(...) = apeleaza functia creeazaContor, definita in acest exemplu
const contor = creeazaContor();
// apasa = numele functiei/metodei definite aici; in paranteze sunt parametrii
function apasa() {
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .textContent = textul din interiorul elementului
  // .creste = proprietate/metoda definita in acest exemplu
  document.getElementById("v").textContent = contor.creste();
}
// reset = numele functiei/metodei definite aici; in paranteze sunt parametrii
function reset() {
  // .reseteaza = proprietate/metoda definita in acest exemplu
  document.getElementById("v").textContent = contor.reseteaza();
}
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// typeof = intoarce tipul unei valori, ca text
afiseazaRezultat("numar este inaccesibil din afară:", typeof numar);
