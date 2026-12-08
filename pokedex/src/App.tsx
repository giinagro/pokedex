import { useEffect, useState, type CSSProperties } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import {
  getPokemon,
  getPokemonList,
  type PokemonListItem,
} from "./services/pokemonService";
import type { Pokemon } from "./types/pokemon";
import "./App.css";

const FAVORITES_STORAGE_KEY = "pokedex_favorites";

const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "Ataque",
  defense: "Defesa",
};

const TYPE_COLORS: Record<string, string> = {
  normal: "#9ca3af",
  fire: "#ef4444",
  water: "#3b82f6",
  electric: "#eab308",
  grass: "#22c55e",
  ice: "#06b6d4",
  fighting: "#c2410c",
  poison: "#a855f7",
  ground: "#d97706",
  flying: "#6366f1",
  psychic: "#ec4899",
  bug: "#84cc16",
  rock: "#78716c",
  ghost: "#6b21a8",
  dragon: "#4f46e5",
  dark: "#374151",
  steel: "#64748b",
  fairy: "#f472b6",
};

const POKEMON_TYPES = [
  "all",
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
];

function loadInitialFavorites(): Pokemon[] {
  try {
    const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? (parsed as Pokemon[]) : [];
  } catch {
    return [];
  }
}

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isShiny, setIsShiny] = useState(false);
  const [favorites, setFavorites] = useState<Pokemon[]>(loadInitialFavorites);

  const [selectedType, setSelectedType] = useState("all");
  const [pokemonList, setPokemonList] = useState<PokemonListItem[]>([]);
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignora caso o armazenamento do navegador esteja bloqueado
    }
  }, [favorites]);

  useEffect(() => {
    let active = true;

    async function loadList() {
      setListLoading(true);
      setListError("");

      try {
        const items = await getPokemonList(selectedType, 24);
        if (active) {
          setPokemonList(items);
        }
      } catch (err: unknown) {
        if (active) {
          setListError(
            err instanceof Error
              ? err.message
              : "Erro ao carregar a lista de Pokémon."
          );
        }
      } finally {
        if (active) {
          setListLoading(false);
        }
      }
    }

    loadList();

    return () => {
      active = false;
    };
  }, [selectedType]);

  async function executeSearch(query: string) {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setError("Digite o nome ou número de um Pokémon.");
      setPokemon(null);
      return;
    }

    setLoading(true);
    setError("");
    setPokemon(null);
    setIsShiny(false);

    try {
      const data = await getPokemon(trimmedQuery);
      setPokemon(data);
      setSearchTerm(data.name);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error: unknown) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Ocorreu um erro inesperado.");
      }
    } finally {
      setLoading(false);
    }
  }

  function handleSearch() {
    executeSearch(searchTerm);
  }

  function handlePreviousPokemon() {
    if (!pokemon || pokemon.id <= 1 || loading) return;
    executeSearch(String(pokemon.id - 1));
  }

  function handleNextPokemon() {
    if (!pokemon || loading) return;
    executeSearch(String(pokemon.id + 1));
  }

  const isFavorite = pokemon
    ? favorites.some((fav) => fav.id === pokemon.id)
    : false;

  function handleToggleFavorite() {
    if (!pokemon) return;

    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === pokemon.id);
      if (exists) {
        return prev.filter((item) => item.id !== pokemon.id);
      }
      return [...prev, pokemon];
    });
  }

  function handleRemoveFavorite(id: number) {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  }

  const normalImage =
    pokemon?.sprites.other["official-artwork"].front_default ?? null;

  const shinyImage =
    pokemon?.sprites.other["official-artwork"].front_shiny ??
    pokemon?.sprites.front_shiny ??
    null;

  const activeImage = isShiny ? shinyImage ?? normalImage : normalImage;

  const heightInMeters = pokemon ? (pokemon.height / 10).toFixed(1) : null;
  const weightInKg = pokemon ? (pokemon.weight / 10).toFixed(1) : null;

  const mainStats = pokemon
    ? pokemon.stats.filter((item) =>
        ["hp", "attack", "defense"].includes(item.stat.name)
      )
    : [];

  const mainType = pokemon?.types[0]?.type.name ?? "normal";
  const typeColor = TYPE_COLORS[mainType] ?? "#e63946";

  const cardStyle = {
    "--type-color": typeColor,
  } as CSSProperties;

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <SearchBar
          searchTerm={searchTerm}
          isLoading={loading}
          onSearchTermChange={setSearchTerm}
          onSearch={handleSearch}
        />

        {loading && (
          <div className="message loading-box" role="status">
            <div className="spinner" />
            <span>Carregando Pokémon...</span>
          </div>
        )}

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        {pokemon && (
          <section className="pokemon-card" style={cardStyle}>
            <div className="card-top-actions">
              {shinyImage && (
                <button
                  type="button"
                  className={`action-btn ${isShiny ? "active" : ""}`}
                  onClick={() => setIsShiny((prev) => !prev)}
                >
                  {isShiny ? "Ver Normal" : "Ver Shiny ✨"}
                </button>
              )}

              <button
                type="button"
                className={`action-btn favorite-btn ${isFavorite ? "favorited" : ""}`}
                onClick={handleToggleFavorite}
              >
                {isFavorite ? "★ Favoritado" : "☆ Favoritar"}
              </button>
            </div>

            <div className="pokemon-image">
              {activeImage ? (
                <img
                  src={activeImage}
                  alt={`${pokemon.name}${isShiny ? " shiny" : ""}`}
                />
              ) : (
                <span>Sem foto</span>
              )}
            </div>

            <h2>{pokemon.name.toUpperCase()}</h2>

            <p className="pokemon-id">Número: #{pokemon.id}</p>

            <div className="pokemon-types">
              {pokemon.types.map((item) => (
                <span key={item.type.name}>{item.type.name}</span>
              ))}
            </div>

            <div className="pokemon-details">
              <div className="detail-box">
                <strong>Altura</strong>
                <span>{heightInMeters} m</span>
              </div>

              <div className="detail-box">
                <strong>Peso</strong>
                <span>{weightInKg} kg</span>
              </div>
            </div>

            <div className="pokemon-abilities">
              <h3>Habilidades</h3>
              <div className="abilities-list">
                {pokemon.abilities.map((item) => (
                  <span key={item.ability.name}>{item.ability.name}</span>
                ))}
              </div>
            </div>

            <div className="pokemon-stats">
              <h3>Estatísticas Base</h3>
              <div className="stats-list">
                {mainStats.map((item) => {
                  const percentage = Math.min((item.base_stat / 200) * 100, 100);

                  return (
                    <div className="stat-row" key={item.stat.name}>
                      <span className="stat-name">
                        {STAT_LABELS[item.stat.name] ?? item.stat.name}
                      </span>

                      <span className="stat-value">{item.base_stat}</span>

                      <div className="stat-bar">
                        <div
                          className="stat-fill"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pokemon-navigation">
              <button
                type="button"
                className="nav-button"
                onClick={handlePreviousPokemon}
                disabled={pokemon.id <= 1 || loading}
              >
                ← Anterior
              </button>

              <button
                type="button"
                className="nav-button"
                onClick={handleNextPokemon}
                disabled={loading}
              >
                Próximo →
              </button>
            </div>
          </section>
        )}

        {!pokemon && !loading && !error && (
          <section className="pokemon-card">
            <div className="pokemon-image">
              <span>?</span>
            </div>

            <h2>Pesquise um Pokémon</h2>

            <p>
              Digite um nome ou número para descobrir
              todas as informações do seu Pokémon favorito, ou clique em um item da lista abaixo.
            </p>
          </section>
        )}

        {favorites.length > 0 && (
          <section className="favorites-section">
            <h3>Favoritos ({favorites.length})</h3>

            <div className="favorites-grid">
              {favorites.map((fav) => {
                const favImage =
                  fav.sprites.other["official-artwork"].front_default ??
                  fav.sprites.front_default;

                return (
                  <div className="favorite-item" key={fav.id}>
                    <button
                      type="button"
                      className="favorite-select"
                      onClick={() => executeSearch(String(fav.id))}
                    >
                      {favImage && <img src={favImage} alt={fav.name} />}
                      <span>
                        #{fav.id} {fav.name}
                      </span>
                    </button>

                    <button
                      type="button"
                      className="favorite-remove"
                      onClick={() => handleRemoveFavorite(fav.id)}
                      aria-label={`Remover ${fav.name} dos favoritos`}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <section className="catalog-section">
          <div className="catalog-header">
            <h3>Explorar por Tipo</h3>
            <div className="type-filters">
              {POKEMON_TYPES.map((typeName) => {
                const isSelected = selectedType === typeName;
                const badgeColor =
                  typeName === "all"
                    ? "#e63946"
                    : TYPE_COLORS[typeName] ?? "#6b7280";

                const filterStyle = {
                  "--filter-color": badgeColor,
                } as CSSProperties;

                return (
                  <button
                    key={typeName}
                    type="button"
                    style={filterStyle}
                    className={`type-filter-btn ${isSelected ? "selected" : ""}`}
                    onClick={() => setSelectedType(typeName)}
                  >
                    {typeName === "all" ? "Todos" : typeName}
                  </button>
                );
              })}
            </div>
          </div>

          {listLoading && (
            <p className="catalog-status">Carregando lista...</p>
          )}

          {listError && (
            <p className="catalog-error">{listError}</p>
          )}

          {!listLoading && !listError && (
            <div className="pokemon-grid">
              {pokemonList.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="pokemon-mini-card"
                  onClick={() => executeSearch(String(item.id))}
                >
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="mini-id">#{item.id}</span>
                  <strong className="mini-name">{item.name}</strong>
                </button>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;