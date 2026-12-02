import type { SubmitEvent } from "react";

interface SearchBarProps {
  searchTerm: string;
  isLoading: boolean;
  onSearchTermChange: (value: string) => void;
  onSearch: () => void;
}

function SearchBar({
  searchTerm,
  isLoading,
  onSearchTermChange,
  onSearch,
}: SearchBarProps) {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isLoading) {
      onSearch();
    }
  }

  return (
    <form className="search-container" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Digite o nome ou número do Pokémon..."
        value={searchTerm}
        disabled={isLoading}
        onChange={(event) => onSearchTermChange(event.target.value)}
      />

      <button type="submit" disabled={isLoading}>
        {isLoading ? "Buscando..." : "Buscar"}
      </button>
    </form>
  );
}

export default SearchBar;