function citesteJson(text) {
    try {
        const obiect = JSON.parse(text);
        console.log("Citit:", obiect);
        return obiect;
    } catch (eroare) {
        console.error(`${eroare.name}: ${eroare.message}`);
        return null;
    } finally {
        console.log("Gata.");
    }
}
citesteJson('{"nume": "Ana"}'); // Citit: {nume: "Ana"}, apoi Gata.
citesteJson("nu este json valid"); // SyntaxError: ..., apoi Gata.

try {
    setTimeout(() => {
        throw new Error("Prea târziu");
    }, 0);
} catch (eroare) {
    console.log("Nu se ajunge aici"); // eroarea apare în consolă, neprinsă
}

try {
    null.nume;
} catch (eroare) {
    if (eroare instanceof TypeError) {
        console.log("Tip greșit de date");
    } else {
        throw eroare; // nu știm să o tratăm, o transmitem mai departe
    }
}

function imparte(a, b) {
    if (b === 0) {
        throw new Error("Împărțirea la zero nu este permisă.");
    }
    return a / b;
}
try {
    console.log(imparte(10, 2)); // 5
    console.log(imparte(10, 0)); // aruncă eroare
} catch (eroare) {
    console.error("Eroare:", eroare.message);
}

const eroare = new Error("Date de intrare invalide.");
eroare.cod = 400;
try {
    throw eroare;
} catch (e) {
    console.log(e.name); // "Error"
    console.log(e.message); // "Date de intrare invalide."
    console.log(e.cod); // 400
}

const promisiune = new Promise((resolve, reject) => {
    reject(new Error("Promisiunea a eșuat."));
});
promisiune
    .then(raspuns => console.log(raspuns))
    .catch(eroare => console.error("Eroare în promisiune:", eroare.message))
    .finally(() => console.log("Terminat"));

async function preiaUtilizator(id) {
    try {
        const response = await
            fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!response.ok) {
            throw new Error(`Eroare HTTP: ${response.status}`);
        }
        return await response.json();
    } catch (eroare) {
        console.error("A apărut o eroare:", eroare.message);
        return null;
    }
}
preiaUtilizator(2); // obiectul utilizatorului
preiaUtilizator(99999); // Eroare HTTP: 404