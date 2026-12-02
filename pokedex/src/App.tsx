import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import { getPokemon } from "./services/pokemonService";
import type { Pokemon } from "./types/pokemon";
import "./App.css";

const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "Ataque",
  defense: "Defesa",
};

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch() {
    if (!searchTerm.trim()) {
      setError("Digite o nome ou número de um Pokémon.");
      setPokemon(null);
      return;
    }

    setLoading(true);
    setError("");
    setPokemon(null);

    try {
      const data = await getPokemon(searchTerm);
      setPokemon(data);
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

  const officialImage =
    pokemon?.sprites.other["official-artwork"].front_default ?? null;

  const heightInMeters = pokemon ? (pokemon.height / 10).toFixed(1) : null;
  const weightInKg = pokemon ? (pokemon.weight / 10).toFixed(1) : null;

  const mainStats = pokemon
    ? pokemon.stats.filter((item) =>
        ["hp", "attack", "defense"].includes(item.stat.name)
      )
    : [];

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
          <section className="pokemon-card">
            <div className="pokemon-image">
              {officialImage ? (
                <img src={officialImage} alt={pokemon.name} />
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
              todas as informações do seu Pokémon favorito.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;