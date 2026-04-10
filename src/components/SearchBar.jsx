function SearchBar({ setQuery }) {
  return (
    <input
      type="text"
      placeholder="Search GitHub users..."
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}

export default SearchBar;