// 119 - API Web Workers: Un Web Worker executa calcule grele intr-un fir separat, fara sa blocheze pagina. Comunicare: worker.postMessage() si onmessage. Codul worker-ului este creat aici dintr-un Blob.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
// const = declara o constanta (nu poate fi reatribuita)
const cod = `
      onmessage = e => {
        const n = e.data;
        let prime = 0;
        for (let i = 2; i <= n; i++) {          // calcul intens: numărăm numerele prime
          let prim = true;
          for (let j = 2; j * j <= i; j++) if (i % j === 0) { prim = false; break; }
          if (prim) prime++;
        }
        postMessage(prime);
      };`;
// new = creeaza un obiect nou cu ajutorul unui constructor
// Worker = ruleaza cod JavaScript in fundal (Web Worker)
// URL = obiect pentru lucrul cu adrese web
// .createObjectURL(blob) = adresa temporara pentru un Blob
// ATENTIE (D-03): .createObjectURL nu apare in documentatia incarcata; se cere documentatia
// aferenta
// Blob = bloc de date (fisier in memorie)
// ATENTIE (D-03): Blob nu apare in documentatia incarcata; se cere documentatia aferenta
const worker = new Worker(URL.createObjectURL(new Blob([cod], { type: "text/javascript" })));
// .onmessage = functia rulata la primirea unui mesaj
// => = functie sageata (arrow function): (parametri) => corpul functiei
worker.onmessage = e =>
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  // .data = datele primite
  afiseazaRezultat(`Numere prime până la 2.000.000: ${e.data} (pagina a rămas interactivă)`);
// function = defineste o functie (bloc de cod reutilizabil)
// calculeaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function calculeaza() {
  afiseazaRezultat("Calculez în worker...");
  // .postMessage(date) = trimite date catre worker / pagina
  worker.postMessage(2000000);
}
