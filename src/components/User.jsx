import React from 'react';

export default function User({ user }) {
  const placeholder = 'https://via.placeholder.com/300x150?text=No+Image';
  return (
    <div className="card user-card">
      <img
        src={user?.photoUrl || placeholder}
        alt={user?.name || 'Usuario'}
        className="card-img-top user-photo"
        loading="lazy"
      />
      <div className="card-body">
        <h5 className="card-title">{user?.name || 'Sin nombre'}</h5>
        <p className="card-text"><strong>Email:</strong> {user?.email || 'N/A'}</p>
        <p className="card-text"><strong>Tel:</strong> {user?.phone || 'N/A'}</p>
        <p className="card-text"><strong>Edad:</strong> {user?.age ?? 'N/A'}</p>
        <p className="card-text"><strong>Dirección:</strong> {user?.address || 'N/A'}</p>
      </div>
    </div>
  );
}
