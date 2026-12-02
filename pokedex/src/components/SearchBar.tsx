
import type { SubmitEvent } from "react";

interface SearchBarProps {
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
  onSearch: () => void;
}

function SearchBar({
  searchTerm,
  onSearchTermChange,
  onSearch,
}: SearchBarProps) {

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch();
  }

  return (
    <form className="search-container" onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Digite o nome ou número do Pokémon..."
        value={searchTerm}
        onChange={(event) => onSearchTermChange(event.target.value)}
      />

      <button type="submit">
        Buscar
      </button>

    </form>
  );
}

export default SearchBar;
