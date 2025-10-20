import React, { useState } from 'react';

export default function Form({ apiUrl, onUserCreated }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    age: '',
    photoUrl: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      alert('Por favor completa los campos requeridos: Nombre, Teléfono y Email.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (!res.ok) {
        const err = await res.json().catch(()=>({ error: 'Error desconocido' }));
        throw new Error(err.error || 'Error al crear usuario');
      }

      const created = await res.json();
      onUserCreated(created);
      setForm({ name: '', phone: '', email: '', address: '', age: '', photoUrl: '' });
    } catch (error) {
      console.error(error);
      alert('No se pudo crear el usuario: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 form-create">
      <div className="row g-2">
        <div className="col-md-6">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Nombre" required className="form-control" />
        </div>
        <div className="col-md-6">
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="Teléfono" required className="form-control" />
        </div>
      </div>

      <div className="row g-2 mt-2">
        <div className="col-md-6">
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email" type="email" required className="form-control" />
        </div>
        <div className="col-md-6">
          <input name="age" value={form.age} onChange={handleChange} placeholder="Edad" type="number" className="form-control" />
        </div>
      </div>

      <div className="row g-2 mt-2">
        <div className="col-12">
          <input name="address" value={form.address} onChange={handleChange} placeholder="Dirección" className="form-control" />
        </div>
      </div>

      <div className="row g-2 mt-2">
        <div className="col-12">
          <input name="photoUrl" value={form.photoUrl} onChange={handleChange} placeholder="URL de la foto (opcional)" className="form-control" />
        </div>
      </div>

      <div className="mt-3">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Creando...' : 'Crear usuario'}
        </button>
      </div>
    </form>
  );
}
