import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import UserList from "./components/UserList";
import RepoList from "./components/RepoList";

function App() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedUser, setSelectedUser] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const [page, setPage] = useState(1);

  useEffect(() => {
    if (query === "") return;

    const timer = setTimeout(() => {
      setLoading(true);
      setError("");

      fetch(`https://api.github.com/search/users?q=${query}`)
        .then(res => res.json())
        .then(data => {
          setUsers(data.items || []);
          setLoading(false);
        })
        .catch(() => {
          setError("Error fetching users");
          setLoading(false);
        });
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  function handleUserClick(username) {
    setSelectedUser(username);
    setPage(1);
    fetchRepos(username, 1);
  }

  function fetchRepos(username, pageNum) {
    setLoading(true);

    fetch(`https://api.github.com/users/${username}/repos?page=${pageNum}&per_page=10`)
      .then(res => res.json())
      .then(data => {
        setRepos(data);
        setLoading(false);

        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "smooth"
        });
      })
      .catch(() => {
        setError("Error fetching repos");
        setLoading(false);
      });
  }

  function nextPage() {
    const newPage = page + 1;
    setPage(newPage);
    fetchRepos(selectedUser, newPage);
  }

  function prevPage() {
    if (page === 1) return;
    const newPage = page - 1;
    setPage(newPage);
    fetchRepos(selectedUser, newPage);
  }

  return (
    <div className={darkMode ? "container dark" : "container"}>
      <h1>GitHub Explorer</h1>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <SearchBar setQuery={setQuery} />

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {!loading && users.length === 0 && query && <p>No users found</p>}

      <UserList users={users} onUserClick={handleUserClick} />

      {selectedUser && repos.length > 0 && (
        <>
          <RepoList repos={repos} />

          <div style={{ margin: "20px" }}>
            <button onClick={prevPage}>⬅ Prev</button>
            <span style={{ margin: "0 10px" }}>Page {page}</span>
            <button onClick={nextPage}>Next ➡</button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;