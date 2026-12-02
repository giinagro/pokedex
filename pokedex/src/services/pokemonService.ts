
import type { Pokemon } from "../types/pokemon";

const API_URL = "https://pokeapi.co/api/v2/pokemon";

export async function getPokemon(
  nameOrId: string
): Promise<Pokemon> {

  const response = await fetch(
    `${API_URL}/${nameOrId.toLowerCase()}`
  );

  if (!response.ok) {
    throw new Error("Pokémon não encontrado!");
  }

  const data: Pokemon = await response.json();

  return data;
}
