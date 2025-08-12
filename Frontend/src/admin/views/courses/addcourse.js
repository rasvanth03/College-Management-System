import React, { useState } from 'react';
import axios from 'axios';

const Addcourses = () => {
  const [data, setData] = useState({
    name: '',
    duration: '',
    department: '',
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
    setError('');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    axios
      .post('http://localhost:5000/course/addcourse', data)
      .then((response) => {
        console.log('Course added successfully:', response.data);
        setData({ name: '', duration: '', department: '' }); 
        alert('courses added')
      })
      .catch((error) => {
        console.error('Error adding course:', error);
        setError('Failed to add course');
      });
  };

  return (
    <div className="container mt-5">
      <h2>Add Courses</h2>
      {error && <p className="text-danger">{error}</p>}
      <form onSubmit={handleRegister}>
        <div className="mb-3">
          <label>Course Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={data.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Duration</label>
          <input
            type="text"
            className="form-control"
            name="duration"
            value={data.duration}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Department</label>
          <input
            type="text"
            className="form-control"
            name="department"
            value={data.department}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">Add Course</button>
      </form>
    </div>
  );
};

export default Addcourses;
