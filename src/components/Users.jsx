import React from 'react';
import User from './User';

export default function Users({ users }) {
  if (!users) return null;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))', gap: 16, marginTop: 20 }}>
      {users.map(user => (
        <User key={user.id} user={user} />
      ))}
    </div>
  );
}
