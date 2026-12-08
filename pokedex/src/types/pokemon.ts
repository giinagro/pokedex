export interface PokemonTypeSlot {
  type: {
    name: string;
  };
}

export interface PokemonAbilitySlot {
  ability: {
    name: string;
  };
}

export interface PokemonStatSlot {
  base_stat: number;
  stat: {
    name: string;
  };
}

export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
    front_shiny?: string | null;
    other: {
      "official-artwork": {
        front_default: string | null;
        front_shiny?: string | null;
      };
    };
  };
  types: PokemonTypeSlot[];
  abilities: PokemonAbilitySlot[];
  stats: PokemonStatSlot[];
}