// 086 - Introducere in clase: Clase: constructor, metode, campuri publice si private (#), getteri si setteri.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// class = defineste o clasa (sablon pentru obiecte)
class ContBancar {
  #sold = 0; // camp privat
  // constructor = metoda rulata automat la crearea obiectului
  constructor(titular) {
    // this = obiectul curent (cel care apeleaza codul)
    // .titular = proprietate/metoda definita in acest exemplu
    this.titular = titular;
  }
  depune(suma) {
    // if = executa blocul doar daca conditia este adevarata
    // += (si -=, *=, /=) = operatie urmata de atribuire (x += 2 inseamna x = x + 2)
    if (suma > 0) this.#sold += suma;
    // return = intoarce rezultatul functiei si o opreste
    return this;
  }
  retrage(suma) {
    // throw = arunca (genereaza) o eroare proprie
    // new = creeaza un obiect nou cu ajutorul unui constructor
    // Error = obiect eroare (are name si message)
    if (suma > this.#sold) throw new Error("fonduri insuficiente");
    this.#sold -= suma;
    return this;
  }
  // get = defineste o metoda citita ca o proprietate (getter)
  get sold() {
    return this.#sold;
  } // getter: citire controlata
}
// const = declara o constanta (nu poate fi reatribuita)
// ContBancar(...) = apeleaza functia ContBancar, definita in acest exemplu
const cont = new ContBancar("Ana");
// .depune = proprietate a obiectului
// .retrage = proprietate a obiectului
cont.depune(100).retrage(30);
// `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .sold = proprietate a obiectului
afiseazaRezultat(`${cont.titular} are ${cont.sold} lei`);
// try = bloc de cod testat pentru erori
try {
  cont.retrage(500);
// catch = bloc care trateaza eroarea aparuta in try
} catch (e) {
  // .message = mesajul erorii
  afiseazaRezultat("Eroare:", e.message);
}
