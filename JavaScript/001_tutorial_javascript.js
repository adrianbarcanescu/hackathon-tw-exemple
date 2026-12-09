// 001 - Tutorial JavaScript: JavaScript este limbajul de programare al web-ului: modifica HTML, CSS si reactioneaza la actiuni. Rezultatele exemplelor din acest folder apar in caseta gri (functia afiseazaRezultat).

// Schimbam continutul unui element HTML
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
// .innerHTML = continutul HTML din interiorul elementului
document.getElementById("demo").innerHTML = "Tutorial JavaScript!";
// new = creeaza un obiect nou cu ajutorul unui constructor
// Date = obiect pentru lucrul cu date calendaristice si ore
// .toDateString() = data intr-un format citibil
document.getElementById("out").innerHTML = "Data curentă: " + new Date().toDateString();
// console = consola browserului (se deschide cu F12)
// .log(...) = scrie valori in consola
console.log("Data curentă:", new Date().toDateString());
