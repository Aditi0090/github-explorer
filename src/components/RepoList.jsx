import { useState, useEffect } from "react";

function RepoList({ repos }) {
  const [sort, setSort] = useState("");
  const [language, setLanguage] = useState("");
  const [bookmarks, setBookmarks] = useState([]);
  const [selectedRepo, setSelectedRepo] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookmarks")) || [];
    setBookmarks(saved);
  }, []);

  function toggleBookmark(repo) {
    let updated;

    const exists = bookmarks.find(item => item.id === repo.id);

    if (exists) {
      updated = bookmarks.filter(item => item.id !== repo.id);
    } else {
      updated = [...bookmarks, repo];
    }

    setBookmarks(updated);
    localStorage.setItem("bookmarks", JSON.stringify(updated));
  }

  function isBookmarked(id) {
    return bookmarks.some(item => item.id === id);
  }

  let filtered = [...repos];

  if (language !== "") {
    filtered = filtered.filter(r =>
      r.language && r.language.toLowerCase().includes(language.toLowerCase())
    );
  }

  if (sort === "stars") {
    filtered.sort((a, b) => b.stargazers_count - a.stargazers_count);
  }

  if (sort === "forks") {
    filtered.sort((a, b) => b.forks_count - a.forks_count);
  }

  return (
    <div>
      <h2>Repositories</h2>

      <select onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="stars">Sort by Stars</option>
        <option value="forks">Sort by Forks</option>
      </select>

      <input
        placeholder="Filter by language"
        onChange={(e) => setLanguage(e.target.value)}
      />

      {filtered.map((repo) => (
        <div
          key={repo.id}
          style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}
        >
          <h3 onClick={() => setSelectedRepo(repo)} style={{ cursor: "pointer" }}>
            {repo.name}
          </h3>

          <p>{repo.description}</p>
          <p>⭐ {repo.stargazers_count}</p>
          <p>🍴 {repo.forks_count}</p>
          <p>{repo.language}</p>

          <button onClick={() => toggleBookmark(repo)}>
            {isBookmarked(repo.id) ? "★ Bookmarked" : "☆ Bookmark"}
          </button>
        </div>
      ))}

      {/* EXTRA DETAILS SECTION */}
      {selectedRepo && (
        <div style={{ border: "2px solid green", padding: "15px", marginTop: "20px" }}>
          <h2>Repository Details</h2>

          <p><b>Name:</b> {selectedRepo.name}</p>
          <p><b>Full Name:</b> {selectedRepo.full_name}</p>
          <p><b>Default Branch:</b> {selectedRepo.default_branch}</p>
          <p><b>Open Issues:</b> {selectedRepo.open_issues_count}</p>
          <p><b>Created At:</b> {selectedRepo.created_at}</p>

          <a href={selectedRepo.html_url} target="_blank">
            View on GitHub
          </a>
        </div>
      )}
    </div>
  );
}

export default RepoList;