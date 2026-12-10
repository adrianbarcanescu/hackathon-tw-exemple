# Laborator 1 – Introducere în JavaScript

**Tehnologii web** · durată: \~2 ore · nivel: începători

## 1. Mediu de lucru

Sunt necesare Visual Studio Code cu extensia **Live Server** și un browser modern. Se creează un folder `lab1` cu fișierele `index.html` și `script.js`.

```html
<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8">
  <title>Laborator 1</title>
</head>
<body>
  <h1>Laborator 1</h1>
  <script src="script.js"></script>
</body>
</html>
```

```javascript
// script.js
console.log("Salut, lume!");
```

**Verificare:** Open with Live Server, apoi `F12` → tab-ul **Console**. Mesajul trebuie să apară în consolă. `console.log()` este principalul instrument de debugging.

---

## 2. Variabile

- `let` – valoarea poate fi reasignată
- `const` – valoarea nu poate fi reasignată (alegerea implicită)
- `var` – varianta veche, de evitat

```javascript
let varsta = 25;
varsta = 26;            // OK

const oras = "București";
// oras = "Cluj";       // Eroare: Assignment to constant variable.

if (true) {
  var a = 1;            // var "scapa" din bloc
  let b = 2;
}
console.log(a);         // 1
// console.log(b);      // Eroare: b is not defined
```

JavaScript este *case sensitive* (`nume` ≠ `Nume`), iar denumirile se scriu în `camelCase`.

---

## 3. Tipuri de date

Tipuri primitive: `string`, `number`, `boolean`, `undefined`, `null`, `symbol`, `bigint`. `object` nu este primitiv.

```javascript
let nume = "Charles";     // string
let varsta = 50;          // number
let esteStudent = true;   // boolean
let necunoscut;           // undefined
let nimic = null;         // null

console.log(typeof nume);     // "string"
console.log(typeof nimic);    // "object"  ← eroare istorică a limbajului

console.log(`Studentul ${nume} are ${varsta} ani`);  // template literal
```

---

## 4. Operatori

```javascript
let x = 10, y = 3;
console.log(x + y);              // 13
console.log(x / y);              // 3.3333333333333335 (nu e împartire intreaga)
console.log(Math.floor(x / y));  // 3
console.log(x % y);              // 1
console.log(x ** y);             // 1000

let total = 5;
total += 2;                      // 7
total++;                         // 8
```

**Comparare.** `==` convertește tipurile, `===` compară și tipul. Se folosesc doar `===` și `!==`.

```javascript
console.log(10 == "10");   // true
console.log(10 === "10");  // false
console.log("5" + 3);      // "53"
console.log("5" - 3);      // 2
```

**Logici:** `&&` (ȘI), `||` (SAU), `!` (NU).

```javascript
const varsta = 20, areBilet = true;
console.log(varsta >= 18 && areBilet);  // true
console.log(!areBilet);                 // false
```

---

## 5. Structuri de control

```javascript
const scor = 75;

if (scor >= 90) {
  console.log("Foarte bine");
} else if (scor >= 80) {
  console.log("Bine");
} else if (scor >= 65) {
  console.log("Suficient");
} else {
  console.log("Insuficient");
}
```

```javascript
const zi = 3;
switch (zi) {
  case 1: console.log("Luni"); break;
  case 2: console.log("Marți"); break;
  case 3: console.log("Miercuri"); break;
  default: console.log("Zi invalidă");
}
```

Fără `break`, execuția continuă în cazul următor.

```javascript
for (let i = 0; i < 5; i++) {
  console.log(`Numărul este ${i}`);
}

let j = 0;
while (j < 3) { console.log(j); j++; }

let k = 0;
do { console.log(k); k++; } while (k < 3);  // rulează cel puțin o dată

for (let n = 1; n <= 10; n++) {
  if (n === 3) continue;  // sare peste 3
  if (n === 6) break;     // oprește bucla
  console.log(n);         // 1 2 4 5
}
```

---

## 6. Greșeli frecvente

| Greșeală | Exemplu | Mesaj / simptom |
| --- | --- | --- |
| `=` în loc de `===` | `if (x = 5)` | condiția e mereu adevărată |
| Ghilimele neînchise | `console.log("Salut);` | `SyntaxError: Invalid or unexpected token` |
| Majuscule greșite | `Console.log(...)` | `Console is not defined` |
| Reasignare `const` | `const a = 1; a = 2;` | `Assignment to constant variable` |

Mesajul din consolă indică tipul erorii și linia (`script.js:5`).

---

## 7. Exerciții

**Nivel A**

1. Afișarea numelui în consolă, cu `const` și template literal. Rezultat: `Salut, Maria!`
2. Verificarea dacă un număr este par sau impar (`%`).
3. Afișarea numerelor pare de la 1 la 10 cu `for`. Rezultat: `2 4 6 8 10`.

**Nivel B**

4. Calculul vârstei din anul nașterii, cu `new Date().getFullYear()`.
5. Un `switch` care afișează ziua săptămânii pentru un număr între 1 și 7 (altfel `Zi invalidă`).
6. Tabla înmulțirii cu 7, în formatul `7 x 3 = 21`.

**Nivel C**

7. Suma numerelor de la 1 la 100 cu `while`. Rezultat: `5050`.
8. Verificarea dacă un număr este palindrom (`12321` → `true`), cu `%` și `Math.floor`.
9. *Bonus:* FizzBuzz de la 1 la 30.

---

## 8. Temă: calculator de medie

Calculul mediei a 4–5 note (`const`) și afișarea unui mesaj în funcție de medie (`>= 9` Excelent, `>= 7` Bine, `>= 5` Admis, altfel Respins), într-un template literal: `Media este 8.25 – Bine`. Codul se reia în laboratorul următor, într-o funcție.
