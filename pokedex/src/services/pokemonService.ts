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