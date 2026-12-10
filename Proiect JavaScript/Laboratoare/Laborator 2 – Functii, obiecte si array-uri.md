# Laborator 2 – Funcții, obiecte și array-uri

**Tehnologii web**&#32;

## 1. Mediu de lucru

Se folosește aceeași configurare ca în laboratorul 1: Visual Studio Code cu **Live Server**. Se creează un folder `lab2` cu fișierele `index.html` și `script.js` (structura `index.html` este cea din laboratorul 1, cu `<script src="script.js"></script>`). Rezultatele se verifică în **Console** (`F12`).

---

## 2. Funcții

O funcție este un bloc de cod reutilizabil, definit o singură dată și apelat de câte ori este nevoie. Ea poate primi **parametri** și poate întoarce o valoare cu `return`.

```javascript
function salut(nume) {
  console.log(`Salut, ${nume}!`);
}

salut("Maria");   // Salut, Maria!
salut("Andrei");  // Salut, Andrei!
```

**`return`.** Funcția întoarce o valoare și se oprește. Fără `return`, rezultatul este `undefined`.

```javascript
function aduna(a, b) {
  return a + b;
}

const suma = aduna(5, 10);
console.log(suma);        // 15

function faraReturn(a, b) {
  a + b;
}
console.log(faraReturn(5, 10));  // undefined
```

**Parametri impliciți.** Dacă argumentul lipsește, se folosește valoarea implicită.

```javascript
function salutImplicit(nume = "student") {
  return `Salut, ${nume}!`;
}

console.log(salutImplicit());         // Salut, student!
console.log(salutImplicit("Elena"));  // Salut, Elena!
```

**Reluarea temei din laboratorul 1.** Calculul mediei devine o funcție reutilizabilă:

```javascript
function calculeazaMedia(n1, n2, n3, n4) {
  return (n1 + n2 + n3 + n4) / 4;
}

console.log(calculeazaMedia(9, 8, 7, 9));  // 8.25
```

---

## 3. Domeniul de vizibilitate (scope)

Variabilele declarate în interiorul unei funcții sunt **locale**: nu pot fi folosite în afara ei. Variabilele din exterior sunt vizibile în interior.

```javascript
const mesaj = "vizibil peste tot";

function test() {
  const local = "vizibil doar în funcție";
  console.log(mesaj);   // OK
  console.log(local);   // OK
}

test();
// console.log(local);  // Eroare: local is not defined
```

---

## 4. Funcții anonime și arrow functions

O funcție poate fi stocată într-o variabilă. Dacă nu are nume, se numește **funcție anonimă**. **Arrow function** este o sintaxă mai scurtă, introdusă în ES6.

```javascript
// funcție anonimă
const aduna = function (a, b) {
  return a + b;
};

// arrow function, cu acolade
const adunaArrow = (a, b) => {
  return a + b;
};

// arrow function scurtă: fără acolade, `return` este implicit
const adunaScurt = (a, b) => a + b;
const dublu = x => x * 2;           // un singur parametru: parantezele sunt opționale
const salutLume = () => console.log("Salut, lume!");

console.log(adunaScurt(2, 3));  // 5
console.log(dublu(7));          // 14
```

**Hoisting.** Declarațiile `function` pot fi apelate înainte de definire. Funcțiile stocate în variabile, nu.

```javascript
salutare();                       // funcționează
function salutare() { console.log("Salutare!"); }

// copie();                       // Eroare: Cannot access 'copie' before initialization
const copie = () => console.log("Copie");
```

---

## 5. Obiecte

Un obiect este o colecție de perechi **cheie: valoare**. Se creează cu acolade `{}`.

```javascript
const student = {
  nume: "Ana",
  varsta: 21,
  an: 2,
  prezinta() {
    return `${this.nume}, ${this.varsta} ani`;
  }
};

console.log(student.nume);        // "Ana"   (notația cu punct)
console.log(student["varsta"]);   // 21      (notația cu paranteze)
console.log(student.prezinta());  // "Ana, 21 ani"

student.email = "ana@exemplu.ro";  // adăugare
student.varsta = 22;               // modificare
delete student.an;                 // ștergere
console.log("email" in student);   // true
```

În interiorul unei metode, `this` se referă la obiectul căruia îi aparține metoda.

**Parcurgerea unui obiect:**

```javascript
const carte = { titlu: "Ion", autor: "Liviu Rebreanu", an: 1920 };

console.log(Object.keys(carte));    // ["titlu", "autor", "an"]
console.log(Object.values(carte));  // ["Ion", "Liviu Rebreanu", 1920]

for (const cheie in carte) {
  console.log(`${cheie}: ${carte[cheie]}`);
}

for (const [cheie, valoare] of Object.entries(carte)) {
  console.log(`${cheie} -> ${valoare}`);
}
```

**Referințe și copiere.** Obiectele (și array-urile) se atribuie prin **referință**: două variabile pot indica același obiect. `const` interzice reasignarea variabilei, nu modificarea conținutului.

```javascript
const a = { x: 1 };
const b = a;           // b indică același obiect
b.x = 99;
console.log(a.x);      // 99

const copie = { ...a };  // copie independentă (spread)
copie.x = 5;
console.log(a.x);        // 99
```

---

## 6. Array-uri

Un array este o listă ordonată de valori. Indicii încep de la **0**.

```javascript
const fructe = ["mere", "banane", "cireșe"];

console.log(fructe[0]);      // "mere"
console.log(fructe.length);  // 3
```

| Metodă | Efect | Modifică array-ul? |
| --- | --- | --- |
| `push(x)` | adaugă la sfârșit | da |
| `pop()` | elimină ultimul element | da |
| `unshift(x)` | adaugă la început | da |
| `shift()` | elimină primul element | da |
| `splice(i, n)` | elimină `n` elemente de la indexul `i` | da |
| `slice(i, j)` | întoarce o copie a porțiunii `[i, j)` | nu |
| `includes(x)` | `true` dacă elementul există | nu |
| `indexOf(x)` | indexul elementului sau `-1` | nu |

```javascript
const lista = ["mere", "banane", "cireșe"];

lista.push("portocale");       // ["mere", "banane", "cireșe", "portocale"]
lista.pop();                   // ["mere", "banane", "cireșe"]
lista.unshift("kiwi");         // ["kiwi", "mere", "banane", "cireșe"]
lista.shift();                 // ["mere", "banane", "cireșe"]

console.log(lista.includes("banane"));  // true
console.log(lista.indexOf("cireșe"));   // 2
console.log(lista.slice(0, 2));         // ["mere", "banane"]

lista.splice(1, 1);            // elimină "banane"
console.log(lista);            // ["mere", "cireșe"]
```

**Parcurgerea array-urilor:**

```javascript
const numere = [1, 2, 3, 4, 5];

for (let i = 0; i < numere.length; i++) {
  console.log(numere[i]);
}

for (const n of numere) {
  console.log(n);
}

numere.forEach((n, index) => {
  console.log(`${index}: ${n}`);
});
```

Pentru array-uri se folosește `for...of`, iar pentru obiecte `for...in`.

---

## 7. Metode de ordin superior: map, filter, reduce, find

Aceste metode primesc o **funcție** ca argument (de obicei o arrow function) și nu modifică array-ul inițial.

```javascript
const note = [10, 7, 9, 5, 8];

const dubluri = note.map(n => n * 2);              // [20, 14, 18, 10, 16]
const foarteBune = note.filter(n => n >= 8);       // [10, 9, 8]
const total = note.reduce((acc, n) => acc + n, 0); // 39
const primaSub6 = note.find(n => n < 6);           // 5

console.log(total / note.length);                  // 7.8
```

- `map` transformă fiecare element și întoarce un array nou
- `filter` păstrează doar elementele care respectă condiția
- `reduce` combină toate elementele într-o singură valoare (`acc` = acumulatorul, `0` = valoarea de start)
- `find` întoarce primul element care respectă condiția (sau `undefined`)

**Array de obiecte** (structura întâlnită cel mai des în aplicații):

```javascript
const studenti = [
  { nume: "Ana", nota: 9 },
  { nume: "Mihai", nota: 6 },
  { nume: "Ioana", nota: 10 }
];

console.log(studenti.map(s => s.nume));                // ["Ana", "Mihai", "Ioana"]
console.log(studenti.filter(s => s.nota >= 9));        // Ana și Ioana

const medie = studenti.reduce((acc, s) => acc + s.nota, 0) / studenti.length;
console.log(medie.toFixed(2));                         // "8.33"
```

---

## 8. Greșeli frecvente

| Greșeală | Exemplu | Mesaj / simptom |
| --- | --- | --- |
| Lipsă `return` | `const f = (a, b) => { a + b };` | rezultatul este `undefined` |
| Funcție neapelată | `console.log(aduna)` în loc de `aduna(2, 3)` | se afișează codul funcției, nu rezultatul |
| Arrow function ca metodă | `prezinta: () => this.nume` | `undefined` (arrow function nu are propriul `this`) |
| Proprietate inexistentă | `student.adresa.oras` | `TypeError: Cannot read properties of undefined` |
| `for...in` pe array | `for (const i in [10, 20])` | `i` este string (`"0"`, `"1"`), nu număr |
| `sort()` fără comparator | `[10, 9, 1].sort()` | `[1, 10, 9]` (sortare ca text); corect: `sort((a, b) => a - b)` |
| Reasignare `const` | `const v = [1]; v = [2];` | `Assignment to constant variable` (dar `v.push(2)` este permis) |

Se citesc cu atenție mesajul și linia din consolă (`script.js:12`).

---

## 9. Exerciții

**Nivel A**

1. O funcție `salut(nume)` care **returnează** textul ` Salut,  ``"``N``ume``le``_``t``a``u``"``!` (se afișează în afara funcției).
2. O funcție `estePar(n)` care returnează `true` sau `false`.
3. Un array cu 5 numere, parcurs cu `for...of`, cu afișarea sumei elementelor.

**Nivel B**

4. O arrow function `patrat(x)`, apoi `map` pe `[1, 2, 3, 4, 5]`. Rezultat: `[1, 4, 9, 16, 25]`.
5. Un obiect `masina` cu `marca`, `model`, `an` și o metodă `detalii()` care returnează `Toyota Corolla (2018)`. Afișarea tuturor proprietăților cu `Object.entries`.
6. O funcție `maxim(arr)` care returnează cel mai mare element, fără `Math.max` (cu o buclă).

**Nivel C**

7. Un array `produse` cu obiecte `{ nume, pret }`. Cu `filter`, `map` și `reduce`: produsele mai scumpe de 50 de lei, doar numele lor și suma prețurilor lor.
8. O funcție `numaraCuvinte(text)` care returnează un obiect cu frecvența fiecărui cuvânt: `"a b a"` → `{ a: 2, b: 1 }` (indiciu: `text.split(" ")`).
9. *Bonus:* o funcție `estePalindrom(text)` pentru șiruri (`"capac"` → `true`), cu `split`, `reverse` și `join`.

---

## 10. Temă: catalog de studenți

Un array de 3–4 studenți, fiecare un obiect cu `nume` și `note` (array cu 4–5 note). Se scriu funcțiile:

- `calculeazaMedia(note)` – reia calculatorul de medie din laboratorul 1, cu `reduce`
- `mesaj(medie)` – întoarce `Excelent` (`>= 9`), `Bine` (`>= 7`), `Admis` (`>= 5`) sau `Respins`

Pentru fiecare student se afișează o linie de forma `Ana – media 8.25 – Bine`, apoi numele studentului cu cea mai mare medie.
