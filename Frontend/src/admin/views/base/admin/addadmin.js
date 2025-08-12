import React, { useState } from 'react';
import axios from 'axios';

const Addadmin = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role:"admin"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
     axios.post('http://localhost:5000/auth/register', formData)
      .then((response)=>{
          setFormData(response.data)
          setFormData({name: '',email: '',password: ''})
      })
        
    console.log('Registering:', formData);

    if (formData.role === 'admin') {
      alert('admin registered');
      return;
    }
  };

  return (
    <div className="container mt-5">
      <h2> Admin Register</h2>
      <form onSubmit={handleRegister}>
        <div className="mb-3">
          <label>Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            className="form-control"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
         <button type="submit" className="btn btn-primary">Register</button>
      </form>
    </div>
  );
};

export default Addadmin;
