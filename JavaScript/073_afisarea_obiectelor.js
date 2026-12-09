// 073 - Afisarea obiectelor: Afisarea unui obiect: dupa proprietati, cu for...in, Object.values/entries, JSON.stringify (direct se afiseaza [object Object]).

// const = declara o constanta (nu poate fi reatribuita)
const p = { nume: "Ion", varsta: 30, oras: "Iași" };
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
// .textContent = textul din interiorul elementului
document.getElementById("a").textContent = "Direct: " + p;
// `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
// .nume = proprietate/metoda definita in acest exemplu
// .varsta = proprietate/metoda definita in acest exemplu
// .oras = proprietate/metoda definita in acest exemplu
document.getElementById("b").textContent = `Proprietăți: ${p.nume}, ${p.varsta}, ${p.oras}`;
// let = declara o variabila vizibila doar in blocul { } curent
let txt = "";
// for = bucla care repeta un bloc de cod
// in = verifica daca o proprietate exista in obiect / parcurge cheile in for...in
// += (si -=, *=, /=) = operatie urmata de atribuire (x += 2 inseamna x = x + 2)
for (const k in p) txt += p[k] + " ";
document.getElementById("c").textContent = "for...in: " + txt;
// Object = constructorul de baza al obiectelor; are metode utile (keys, values etc.)
// .values() = valorile
document.getElementById("d").textContent = "Object.values: " + Object.values(p);
// JSON = obiect pentru conversia intre text JSON si obiecte JavaScript
// .stringify(obiect) = transforma obiectul in text JSON
document.getElementById("e").textContent = "JSON.stringify: " + JSON.stringify(p);
