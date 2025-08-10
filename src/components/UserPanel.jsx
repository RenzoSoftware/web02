import React from 'react';
import usersData from '../data/usersData.json'; // 📁 Archivo JSON con usuarios

const UserPanel = () => {
  return (
    <section className="user-panel">
      <h2>Usuarios registrados</h2>
      <ul>
        {usersData.map((user, index) => (
          <li key={index}>
            {user.name} — {user.email}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default UserPanel;