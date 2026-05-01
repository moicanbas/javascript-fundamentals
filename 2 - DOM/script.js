const card = document.getElementById("card");
const button = document.getElementById("btn");

// Generar ID aleatorio
function getRandomId() {
  return Math.floor(Math.random() * 826) + 1;
}

// Consumir API
async function fetchCharacter() {
  const id = getRandomId();

  try {
    const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
    const data = await res.json();

    renderCharacter(data);
  } catch (error) {
    card.innerHTML = `<p>Error al cargar personaje</p>`;
    console.error(error);
  }
}

// Renderizar en DOM
function renderCharacter(character) {
  card.innerHTML = `
    <img src="${character.image}" class="mx-auto rounded mb-4"/>
    <h3 class="text-xl font-bold">${character.name}</h3>
    <p class="text-gray-400">${character.status} - ${character.species}</p>
  `;
}

// Evento
button.addEventListener("click", fetchCharacter);


// Ejercicios sugeridos (DOM)
// Mostrar 5 personajes en lugar de 1
// Agregar loader mientras carga
// Mostrar error visual si falla la API
// Agregar botón “limpiar”
// Renderizar lista en vez de tarjeta
// Filtrar por especie
// Mostrar episodios
// Agregar paginación básica