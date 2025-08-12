import axios from 'axios'
import { useEffect, useState } from 'react'

const Viewuser = () => {
  const [getdetail, setDetail] = useState([]) //get all user details
  const [courses, setCourses] = useState([]) // handle course details
  const [formData, setFormData] = useState({ //create student
    userId:"",
    rollNumber: '',
    department: '',
    year: '',
    courseId: ''
  })

  useEffect(() => {
    // Fetch all users
    axios.get('http://localhost:5000/auth/allstudent')
      .then((response) => {
        setDetail(response.data)
      })
      .catch(error => {
        console.log("get axios error", error)
      })

    // Fetch all courses
    axios.get('http://localhost:5000/course/viewcourse')
      .then((res) => {
        setCourses(res.data)
      })
      .catch((err) => {
        console.error("Error fetching courses:", err)
      })
  }, [])

  const handlemodalsubmit = (e) => {
    e.preventDefault()
    // console.log("Posting data:", formData)
    axios.post('http://localhost:5000/student/addstudent', formData)
      .then((response) => {
        setFormData(response.data)
        alert("Student added successfully!")
      })
      .catch((error) => {
        console.error("Error submitting form:", error)
        alert("Error adding student")
      })
  }
  
  const addhandler=(getuser)=>{
    setFormData(prev=>({ ...prev,userId:getuser._id
    }))
  }

  return (
    <>
      <div className="container m-4">
        <h1>ALL Students</h1>
        <table className="table table-striped mt-3">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Role</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {getdetail.map((getuser) => (
              <tr key={getuser._id}>
                <td>{getuser.name}</td>
                <td>{getuser.email}</td>
                <td>{getuser.role}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-primary me-2"
                    data-bs-toggle="modal"
                    data-bs-target="#exampleModal"
                    onClick={()=>{addhandler(getuser)}}
                  >
                    Add
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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
              <h5 className="modal-title" id="exampleModalLabel">Add Details</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <form onSubmit={handlemodalsubmit} id="addStudentForm">
              <div className="modal-body">
                <div className="form-group mb-2">
                  <label htmlFor="roll-number" className="col-form-label">Roll Number:</label>
                  <input
                    type="text"
                    className="form-control"
                    id="roll-number"
                    value={formData.rollNumber}
                    onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group mb-2">
                  <label htmlFor="department" className="col-form-label">Department:</label>
                  <input
                    type="text"
                    className="form-control"
                    id="department"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group mb-2">
                  <label htmlFor="year" className="col-form-label">Year:</label>
                  <input
                    type="text"
                    className="form-control"
                    id="year"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group mb-2">
                  <label htmlFor="course" className="col-form-label">Select Course:</label>
                  <select
                    id="course"
                    value={formData.courseId}
                    onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
                    className="form-select"
                    required
                  >
                    <option value="">-- Select --</option>
                    {courses.map(course=> (
                      <option key={course._id} value={course._id}>
                        {course.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
                <button type="submit" form="addStudentForm" className="btn btn-primary">
                  Send message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default Viewuser
