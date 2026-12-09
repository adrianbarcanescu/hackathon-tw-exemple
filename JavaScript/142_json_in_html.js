// 142 - JSON in HTML: Generarea de HTML din date JSON: tabele si liste derulante construite dinamic.

// const = declara o constanta (nu poate fi reatribuita)
// JSON = obiect pentru conversia intre text JSON si obiecte JavaScript
// .parse(text) = transforma textul (JSON sau data) intr-o valoare
const date = JSON.parse(
  '[{"nume":"Ana","oras":"Iași"},{"nume":"Ion","oras":"Cluj"},{"nume":"Maria","oras":"Brașov"}]'
);
// let = declara o variabila vizibila doar in blocul { } curent
let tabel = "<table><tr><th>Nume</th><th>Oraș</th></tr>";
// `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
// for = bucla care repeta un bloc de cod
// of = parcurge valorile unui obiect iterabil in for...of
// .nume = proprietate a obiectului
// .oras = proprietate a obiectului
// += (si -=, *=, /=) = operatie urmata de atribuire (x += 2 inseamna x = x + 2)
for (const p of date) tabel += `<tr><td>${p.nume}</td><td>${p.oras}</td></tr>`;
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
// .innerHTML = continutul HTML din interiorul elementului
document.getElementById("tabel").innerHTML = tabel + "</table>";
// .map(f) = tablou nou cu rezultatul lui f pentru fiecare element
// .join(separator) = uneste elementele tabloului intr-un text
// => = functie sageata (arrow function): (parametri) => corpul functiei
document.getElementById("select").innerHTML = date.map(p => `<option>${p.nume}</option>`).join("");
