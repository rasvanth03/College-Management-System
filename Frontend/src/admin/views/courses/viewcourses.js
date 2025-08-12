import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Viewcourse = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState({
    name: '',
    duration: '',
    department: '',
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get('http://localhost:5000/course/viewcourse');
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const handleUpdate = async () => {
    try {
      await axios.put(
        `http://localhost:5000/course/updatecourse/${selectedCourse._id}`,
      );
      alert('Course updated successfully');
      location.reload();
      fetchCourses();
    } catch (error) {
      console.error('Error updating course:', error);
    }
  };

   const deletecourse=(id)=>{
    axios.delete(`http://localhost:5000/course/${id}`)
    .then((response)=>{
      setCourses(response.data)
      alert("course deleted")
      location.reload();
    })
    .catch((error)=>{
      console.log(error)
    }) 
   }

  return (
    <div className="container mt-4">
      <h1>All Courses</h1>
      <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th scope="col">Course Name</th>
            <th scope="col">Duration</th>
            <th scope="col">Department</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course._id}>
              <td>{course.name}</td>
              <td>{course.duration}</td>
              <td>{course.department}</td>
              <td>
                <button
                  type="button"
                  className="btn btn-primary me-2"
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModal"
                  onClick={() => setSelectedCourse(course)}
                >
                  Update
                </button>
                <button className="btn btn-danger" onClick={() => deletecourse(course._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                Update Course
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleUpdate}>
                <div className="form-group mb-3">
                  <label className="col-form-label">Course Name:</label>
                  <input
                    type="text"
                    className="form-control"
                    value={selectedCourse.name}
                    onChange={(e) =>
                      setSelectedCourse({ ...selectedCourse, name: e.target.value })
                    }
                  />
                </div>
                <div className="form-group mb-3">
                  <label className="col-form-label">Duration:</label>
                  <input
                    type="text"
                    className="form-control"
                    value={selectedCourse.duration}
                    onChange={(e) =>
                      setSelectedCourse({ ...selectedCourse, duration: e.target.value })
                    }
                  />
                </div>
                <div className="form-group mb-3">
                  <label className="col-form-label">Department:</label>
                  <input
                    type="text"
                    className="form-control"
                    value={selectedCourse.department}
                    onChange={(e) =>
                      setSelectedCourse({ ...selectedCourse, department: e.target.value })
                    }
                  />
                </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                Close
              </button>
              <button type="submit" className="btn btn-primary"  data-bs-dismiss="modal">
                Save Changes
              </button>
            </div>
              </form>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Viewcourse;
