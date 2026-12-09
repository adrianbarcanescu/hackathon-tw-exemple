// 087 - Mostenirea claselor: extends creeaza o clasa copil care mosteneste clasa parinte; super(...) apeleaza constructorul parintelui, super.metoda() o metoda a parintelui.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// class = defineste o clasa (sablon pentru obiecte)
class Masina {
  // constructor = metoda rulata automat la crearea obiectului
  constructor(marca) {
    // this = obiectul curent (cel care apeleaza codul)
    // .marca = proprietate/metoda definita in acest exemplu
    this.marca = marca;
  }
  prezinta() {
    // return = intoarce rezultatul functiei si o opreste
    return "Am o " + this.marca;
  }
}
// extends = clasa mosteneste alta clasa
class Model extends Masina {
  constructor(marca, model) {
    // super = apeleaza constructorul sau metodele clasei parinte
    super(marca); // constructorul parintelui
    // .model = proprietate/metoda definita in acest exemplu
    this.model = model;
  }
  arata() {
    // .prezinta = proprietate a obiectului
    return super.prezinta() + ", modelul " + this.model;
  }
}
// const = declara o constanta (nu poate fi reatribuita)
// new = creeaza un obiect nou cu ajutorul unui constructor
// Model(...) = apeleaza functia Model, definita in acest exemplu
const m = new Model("Dacia", "Logan");
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .arata = proprietate a obiectului
afiseazaRezultat(m.arata());
// instanceof = verifica daca obiectul este creat din clasa data
afiseazaRezultat("instanceof Masina:", m instanceof Masina);
