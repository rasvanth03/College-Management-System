import axios from "axios";
import { useEffect, useState } from "react"

export default function Viewstudent(){

const[viewstudent,setViewstudent]=useState([]);
const[course,setCourses]=useState([]);
const[updatestu,setUpdatestudent]=useState({})

useEffect(()=>{
    axios.get("http://localhost:5000/student/viewstudent")
    .then((response)=>{
        setViewstudent(response.data)
    })
    .catch(error=>{console.log("view student error",error)})
    fetchCourses();
})

 const fetchCourses = async () => {
    try {
      const response = await axios.get('http://localhost:5000/course/viewcourse');
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };
const updatestudent=(id)=>{
  try{
    axios.put(`http://localhost:5000/student/updatestudent/${id}`,updatestu)
    .then((response)=>{
      setUpdatestudent(response.data)
    })
    }catch(error) {
      console.log("update student error",error)
    }
}
    return(
        <>
        <h1>Student Details</h1>
       <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th scope="col">Roll Number</th>
            <th scope="col">Department</th>
            <th scope="col">Year</th>
            <th scope="col">Courses</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {viewstudent.map((student) => (
            <tr key={student._id}>
              <td>{student.rollNumber}</td>
              <td>{student.department}</td>
              <td>{student.year}</td>
              <td>{course.find(courses=>courses._id === student.courseId)?.name}</td>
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
                Update Student
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="form-group mb-3">
                  <label className="col-form-label">Roll Numeber:</label>
                  <input
                    type="text"
                    className="form-control"

                  />
                </div>
                <div className="form-group mb-3">
                  <label className="col-form-label">Department:</label>
                  <input
                    type="text"
                    className="form-control"

                  />
                </div>
                <div className="form-group mb-3">
                  <label className="col-form-label">Year:</label>
                  <input
                    type="text"
                    className="form-control"
                  />
                </div>
                <div className="form-group mb-3">
                  <label className="col-form-label">Course:</label>
                  <input
                    type="text"
                    className="form-control"
                  />
                </div>
                  <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                Close
              </button>
              </form>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-primary"  data-bs-dismiss="modal">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
        </>
    )
}