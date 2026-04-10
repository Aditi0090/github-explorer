function UserList({ users, onUserClick }) {
  return (
    <div>
      {users.map((user) => (
        <div
          key={user.id}
          onClick={() => onUserClick(user.login)}
          style={{ cursor: "pointer", margin: "10px 0" }}
        >
          <img src={user.avatar_url} width="50" />
          <p>{user.login}</p>
        </div>
      ))}
    </div>
  );
}

export default UserList;