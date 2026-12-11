const Utilizator = "adrianbarcanescu";
let proiecte = [];

async function incarcaProiecte() {
  try {
    const response = await fetch(
      `https://api.github.com/users/${Utilizator}/repos`,
    );
    if (!response.ok) {
      throw new Error(`Eroare HTTP: ${response.status}`);
    }
    proiecte = await response.json();
    console.log(proiecte);
    afiseazaProiecte();
  } catch (error) {
    const output = document.getElementById("eroare");
    output.className = "eroare";
    output.textContent = error.message;
  }
}

incarcaProiecte();


const listaProiecte = document.getElementById("lista-proiecte");

function afiseazaProiecte() {

    proiecte.forEach((proiect) => {

        const item = document.createElement("li");
        item.style.fontFamily = "Times New Roman, serif";
        item.style.fontSize = "20px";
        item.style.color = "var(--culoare-cuaternara)";
        const reponame = document.createElement("h3");

        reponame.textContent = proiect.name;

        const description = document.createElement("p");
        if(proiect.description === null) {
            description.textContent = "Fără descriere";
        } else {
            description.textContent = proiect.description;
        }

        const stars = document.createElement("p");
        stars.textContent = proiect.stargazers_count + " stele";
        listaProiecte.append(item);
        item.append(reponame);
        item.append(description);
        item.append(stars);
    });
}