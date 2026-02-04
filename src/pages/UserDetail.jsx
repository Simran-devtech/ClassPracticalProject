import React from 'react';
import { useParams } from 'react-router-dom';
import Home from './Home';

function UserDetail() {
  const { id } = useParams();

  const users = {
    1: { name: "Alice", info: "Frontend Developer" },
    2: { name: "Bob", info: "Backend Engineer" },
    3: { name: "Charlie", info: "UI/UX Designer" }
  };

  const user = users[id];

  return (
    <div>
      {user ? (
        <>
          <h1>User Detail</h1>
          <p>Name: {user.name}</p>
          <p>Info: {user.info}</p>
        </>
      ) : (
        <p>User not found</p>
      )}
      <Home /> {/* Reuse Home button */}
    </div>
  );
}

export default UserDetail;
