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
    genereazaLimbaje();
  } catch (error) {
    const output = document.getElementById("eroare");
    output.className = "eroare";
    output.textContent = error.message;
  }
}

incarcaProiecte();

const listaProiecte = document.getElementById("lista-proiecte");

function afiseazaProiecte() {
  listaProiecte.innerHTML = "";
  const cautare = document.getElementById("cautare").value;
  const limbajSelectat = document.getElementById("limbaj").value;

  const rezultat = proiecte.filter((p) =>p.name.includes(cautare) &&
      (limbajSelectat === "" || p.language === limbajSelectat));

  const sortare = document.getElementById("sortare").value;

 for (let i = 0; i < rezultat.length-1; i++) {
let schimba = false;

  if (sortare === "vechi") {
    schimba = rezultat[i].created_at > rezultat[i + 1].created_at;
  } else {
    schimba = rezultat[i].created_at < rezultat[i + 1].created_at;
  }

  if (schimba) {
    let aux = rezultat[i];
    rezultat[i] = rezultat[i + 1];
    rezultat[i + 1] = aux;
    i = -1;
  }
}

    rezultats.forEach((proiect) => {
    const item = document.createElement("li");
    item.style.fontFamily = "Times New Roman, serif";
    item.style.fontSize = "20px";
    item.style.color = "var(--culoare-cuaternara)";
    const reponame = document.createElement("h3");

    reponame.textContent = proiect.name;

    const description = document.createElement("p");
    if (proiect.description === null) {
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
