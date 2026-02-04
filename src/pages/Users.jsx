import React from 'react';
import { Link } from 'react-router-dom';
import Home from './Home';

function Users() {
  const users = [
    { id: 1, name: "Alice", info: "Frontend Developer" },
    { id: 2, name: "Bob", info: "Backend Engineer" },
    { id: 3, name: "Charlie", info: "UI/UX Designer" }
  ];

  return (
    <div>
      <h1>Users Page</h1>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
      <Home /> {/* Reuse Home button */}
    </div>
  );
}

export default Users;
