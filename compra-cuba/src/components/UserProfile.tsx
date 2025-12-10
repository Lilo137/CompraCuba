import React, { useState } from 'react';
import '../App.css';

interface UserProfileData {
  name: string;
  email: string;
  ci: string;
  age: number;
  address: string;
  phone: string;
}

const UserProfile: React.FC = () => {
  const [user, setUser] = useState<UserProfileData>({
    name: 'Juan Pérez',
    email: 'juan.perez@example.com',
    ci: '12345678901',
    age: 30,
    address: 'Calle 123, #456, La Habana',
    phone: '+53 51234567'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<UserProfileData>(user);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: name === 'age' ? parseInt(value) : value
    }));
  };

  const handleSave = () => {
    setUser(editData);
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditData(user);
  };

  const handleCancel = () => {
    setEditData(user);
    setIsEditing(false);
  };

  return (
    <div className="user-profile-container">
      <h2>Mi Perfil</h2>
      
      <div className="profile-info">
        {isEditing ? (
          <div className="edit-form">
            <div className="form-group">
              <label htmlFor="name">Nombre Completo</label>
              <input
                type="text"
                id="name"
                name="name"
                value={editData.name}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Correo Electrónico</label>
              <input
                type="email"
                id="email"
                name="email"
                value={editData.email}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="ci">Carnet de Identidad</label>
              <input
                type="text"
                id="ci"
                name="ci"
                value={editData.ci}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="age">Edad</label>
              <input
                type="number"
                id="age"
                name="age"
                value={editData.age}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="address">Dirección</label>
              <input
                type="text"
                id="address"
                name="address"
                value={editData.address}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="phone">Teléfono</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={editData.phone}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="form-actions">
              <button className="cancel-btn" onClick={handleCancel}>Cancelar</button>
              <button className="save-btn" onClick={handleSave}>Guardar</button>
            </div>
          </div>
        ) : (
          <div className="view-profile">
            <div className="profile-field">
              <label>Nombre:</label>
              <span>{user.name}</span>
            </div>
            
            <div className="profile-field">
              <label>Correo Electrónico:</label>
              <span>{user.email}</span>
            </div>
            
            <div className="profile-field">
              <label>Carnet de Identidad:</label>
              <span>{user.ci}</span>
            </div>
            
            <div className="profile-field">
              <label>Edad:</label>
              <span>{user.age}</span>
            </div>
            
            <div className="profile-field">
              <label>Dirección:</label>
              <span>{user.address}</span>
            </div>
            
            <div className="profile-field">
              <label>Teléfono:</label>
              <span>{user.phone}</span>
            </div>
            
            <button className="edit-btn" onClick={handleEdit}>Editar Perfil</button>
          </div>
        )}
      </div>
      
      <div className="profile-actions">
        <button className="change-password-btn">Cambiar Contraseña</button>
        <button className="order-history-btn">Historial de Pedidos</button>
      </div>
    </div>
  );
};

export default UserProfile;