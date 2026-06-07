const STORAGE_KEYS = {
  animals: "arca_animals",
  user: "arca_user",
  users: "arca_users",
  favorites: "arca_favorites",
  pendingRedirect: "arca_pending_redirect",
  schedule: "arca_schedule",
};

const initialAnimals = [
  {
    id: "alfredo",
    name: "Alfredo",
    species: "Cachorro",
    sex: "Macho",
    age: "3 anos",
    size: "Medio",
    weight: "4kg",
    location: "Serra, ES - Jardim da Serra",
    image:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=80",
    description:
      "Alfredo e um cachorro de 3 anos cheio de energia e carinho. Muito brincalhao e curioso, adora correr, passear e ficar perto das pessoas que ama.",
  },
  {
    id: "bellinha",
    name: "Bellinha",
    species: "Gato",
    sex: "Femea",
    age: "2 anos",
    size: "Pequeno",
    weight: "3kg",
    location: "Serra, ES - Manguinhos",
    image:
      "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=900&q=80",
    description:
      "Bellinha e tranquila, esperta e muito afetuosa. Gosta de ambientes calmos, carinho no queixo e observar tudo de um cantinho confortavel.",
  },
  {
    id: "gugu",
    name: "Gugu",
    species: "Cachorro",
    sex: "Macho",
    age: "4 anos",
    size: "Medio",
    weight: "6kg",
    location: "Serra, ES - Jacaraipe",
    image:
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=80",
    description:
      "Gugu e companheiro, carinhoso e cheio de charme. Procura uma familia paciente para dividir caminhadas, brincadeiras e muitos momentos bons.",
  },
  {
    id: "luna",
    name: "Luna",
    species: "Cachorro",
    sex: "Femea",
    age: "1 ano",
    size: "Pequeno",
    weight: "5kg",
    location: "Serra, ES - Laranjeiras",
    image:
      "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=900&q=80",
    description:
      "Luna e doce, alegre e adora companhia. Gosta de brincar no quintal e se adapta bem a familias carinhosas.",
  },
  {
    id: "thor",
    name: "Thor",
    species: "Cachorro",
    sex: "Macho",
    age: "5 anos",
    size: "Grande",
    weight: "18kg",
    location: "Serra, ES - Barcelona",
    image:
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=80",
    description:
      "Thor e calmo, protetor e muito fiel. Precisa de espaco para caminhar e uma familia que respeite seu ritmo.",
  },
  {
    id: "mel",
    name: "Mel",
    species: "Gato",
    sex: "Femea",
    age: "8 meses",
    size: "Pequeno",
    weight: "2kg",
    location: "Serra, ES - Valparaiso",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80",
    description:
      "Mel e curiosa, carinhosa e muito esperta. Ama brinquedos leves, cantinhos altos e carinho quando pega confianca.",
  },
];

const retiredSeedAnimalIds = ["nina", "bob", "amora", "adad", "rudo"];

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getAnimals() {
  const stored = localStorage.getItem(STORAGE_KEYS.animals);
  if (!stored) {
    localStorage.setItem(STORAGE_KEYS.animals, JSON.stringify(initialAnimals));
    return initialAnimals;
  }

  try {
    const animals = JSON.parse(stored).filter(
      (animal) => !retiredSeedAnimalIds.includes(animal.id)
    );
    const merged = [...animals];
    initialAnimals.forEach((initialAnimal) => {
      const existing = merged.find((animal) => animal.id === initialAnimal.id);
      if (!existing) {
        merged.push(initialAnimal);
      } else if (existing.id === "luna") {
        existing.image = initialAnimal.image;
      }
    });
    if (merged.length !== animals.length) saveAnimals(merged);
    return merged;
  } catch {
    localStorage.setItem(STORAGE_KEYS.animals, JSON.stringify(initialAnimals));
    return initialAnimals;
  }
}

function saveAnimals(animals) {
  localStorage.setItem(STORAGE_KEYS.animals, JSON.stringify(animals));
}

function getAnimalById(id) {
  return getAnimals().find((animal) => animal.id === id) || null;
}

function addAnimal(data) {
  const animals = getAnimals();
  const baseId = slugify(data.name) || `pet-${Date.now()}`;
  let id = baseId;
  let index = 2;

  while (animals.some((animal) => animal.id === id)) {
    id = `${baseId}-${index}`;
    index += 1;
  }

  const animal = { id, ...data };
  animals.push(animal);
  saveAnimals(animals);
  return animal;
}

/* ── Favoritos ──────────────────────────────────────────── */
function getFavorites() {
  const stored = localStorage.getItem(STORAGE_KEYS.favorites);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

function isFavorite(id) {
  return getFavorites().includes(id);
}

function toggleFavorite(id) {
  const favorites = getFavorites();
  const index = favorites.indexOf(id);
  if (index >= 0) {
    favorites.splice(index, 1);
  } else {
    favorites.push(id);
  }
  localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  return index < 0; // true se foi adicionado
}

function getFavoriteAnimals() {
  const favorites = getFavorites();
  return getAnimals().filter((animal) => favorites.includes(animal.id));
}
