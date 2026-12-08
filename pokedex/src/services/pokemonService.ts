import type { Pokemon } from "../types/pokemon";

const API_URL = "https://pokeapi.co/api/v2/pokemon";

export async function getPokemon(nameOrId: string): Promise<Pokemon> {
  const cleanQuery = nameOrId.trim().toLowerCase();

  let response: Response;

  try {
    response = await fetch(`${API_URL}/${encodeURIComponent(cleanQuery)}`);
  } catch {
    throw new Error("Erro de conexão. Verifique sua internet e tente novamente.");
  }

  if (response.status === 404) {
    throw new Error("Pokémon não encontrado! Verifique o nome ou número.");
  }

  if (!response.ok) {
    throw new Error("Erro ao consultar a PokéAPI. Tente novamente mais tarde.");
  }

  const data: Pokemon = await response.json();

  return data;
}

export interface PokemonListItem {
  id: number;
  name: string;
  image: string;
}

interface PokeApiNamedResource {
  name: string;
  url: string;
}

interface PokeApiListResponse {
  results: PokeApiNamedResource[];
}

interface PokeApiTypeSlotResponse {
  pokemon: {
    pokemon: PokeApiNamedResource;
  }[];
}

function extractIdFromUrl(url: string): number | null {
  const parts = url.replace(/\/+$/, "").split("/");
  const lastPart = Number(parts[parts.length - 1]);
  return Number.isFinite(lastPart) && lastPart > 0 ? lastPart : null;
}

function buildArtworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export async function getPokemonList(
  typeFilter: string,
  limit = 24
): Promise<PokemonListItem[]> {
  if (typeFilter === "all") {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=0`
    );

    if (!response.ok) {
      throw new Error("Não foi possível carregar a lista de Pokémon.");
    }

    const data: PokeApiListResponse = await response.json();

    return data.results
      .map((item) => {
        const id = extractIdFromUrl(item.url);
        if (!id) return null;
        return {
          id,
          name: item.name,
          image: buildArtworkUrl(id),
        };
      })
      .filter((item): item is PokemonListItem => item !== null);
  }

  const response = await fetch(
    `https://pokeapi.co/api/v2/type/${encodeURIComponent(typeFilter.toLowerCase())}`
  );

  if (!response.ok) {
    throw new Error("Não foi possível filtrar os Pokémon por tipo.");
  }

  const data: PokeApiTypeSlotResponse = await response.json();

  return data.pokemon
    .map((entry) => {
      const id = extractIdFromUrl(entry.pokemon.url);
      if (!id) return null;
      return {
        id,
        name: entry.pokemon.name,
        image: buildArtworkUrl(id),
      };
    })
    .filter((item): item is PokemonListItem => item !== null)
    .slice(0, limit);
}