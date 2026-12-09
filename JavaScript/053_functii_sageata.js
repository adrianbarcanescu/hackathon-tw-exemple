// 053 - Functii sageata (arrow): Functiile sageata au o sintaxa scurta: (parametri) => expresie. Nu au propriul this: il preiau din contextul in care sunt scrise.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// => = functie sageata (arrow function): (parametri) => corpul functiei
const salut = () => "Salut!";
const dublu = x => x * 2; // un parametru: fara paranteze
const suma = (a, b) => a + b;
const complex = (a, b) => {
  const s = a + b;
  // return = intoarce rezultatul functiei si o opreste
  return s * s;
}; // bloc cu return
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// salut(...) = apeleaza functia salut, definita in acest exemplu
// dublu(...) = apeleaza functia dublu, definita in acest exemplu
// suma(...) = apeleaza functia suma, definita in acest exemplu
// complex(...) = apeleaza functia complex, definita in acest exemplu
afiseazaRezultat(salut(), dublu(4), suma(2, 3), complex(1, 2));
// .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
afiseazaRezultat([1, 2, 3].map(n => n * 10));

const contor = {
  valoare: 0,
  porneste() {
    // sageata foloseste this al metodei (obiectul contor)
    // .forEach(f) = apeleaza f pentru fiecare element
    // this = obiectul curent (cel care apeleaza codul)
    // .valoare = proprietate/metoda definita in acest exemplu
    // ++ / -- = creste / scade valoarea cu 1
    [1, 2, 3].forEach(() => this.valoare++);
    return this.valoare;
  }
};
// .porneste = proprietate a obiectului
afiseazaRezultat("this în săgeată:", contor.porneste());
