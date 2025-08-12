import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Select from 'react-select';

const Faculty = () => {
  const [faculty, setFaculty] = useState([]);
  const [courses, setCourses] = useState([]);
  const [subject, setSubject] = useState([]);
  const [facultybyID, setFacultybyID] = useState({
    userId: "",
    employeeId: "",
    courseId: "",
    subjects: []
  });

  useEffect(() => {
    viewfaculty();
    viewcourse();
    listsubject();
  }, []);

  const viewfaculty = () => {
    axios
      .get('http://localhost:5000/auth/allfaculty')
      .then((response) => setFaculty(response.data))
      .catch((error) => console.log("all faculty error", error));
  };

  const viewcourse = () => {
    axios
      .get("http://localhost:5000/course/viewcourse")
      .then((response) => setCourses(response.data))
      .catch((error) => console.log("viewcourse error", error));
  };

  const listsubject = () => {
    axios
      .get('http://localhost:5000/subject/viewsubject')
      .then((response) => setSubject(response.data))
      .catch((error) => console.log("view subject error", error));
  };

  const handlefaculty = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/faculty/facultybyID", facultybyID)
      .then((response) => {
        console.log("Faculty added:", response.data);
        setFacultybyID({
          userId: "",
          employeeId: "",
          courseId: "",
          subjects: []
        });
      })
      .catch(error => {
        console.log("facultyby id error", error);
      });
  };

  const getFilteredSubjects = () =>
    subject.filter(sub => String(sub.courseId) === String(facultybyID.courseId));

  const subjectOptions = getFilteredSubjects().map(sub => ({
    value: sub._id,
    label: sub.subjectname
  }));

  const selectedSubjects = subjectOptions.filter(option =>
    facultybyID.subjects.includes(option.value)
  );

  return (
    <>
      <div className="container m-4">
        <h1>Faculty</h1>
        <table className="table table-striped mt-3">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {faculty.map((allfaculty) => (
              <tr key={allfaculty._id}>
                <td>{allfaculty.name}</td>
                <td>{allfaculty.email}</td>
                <td>{allfaculty.role}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-primary me-2"
                    data-bs-toggle="modal"
                    data-bs-target="#exampleModal"
                    onClick={() =>
                      setFacultybyID({
                        userId: allfaculty._id,
                        employeeId: '',
                        courseId: '',
                        subjects: []
                      })
                    }
                  >
                    Add Faculty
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
              <h5 className="modal-title" id="exampleModalLabel">Add Faculty</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <form onSubmit={handlefaculty}>
              <div className="modal-body">
                {/* Employee ID */}
                <div className="form-group mb-3">
                  <label className="col-form-label">Employee ID:</label>
                  <input
                    type="text"
                    className="form-control"
                    value={facultybyID.employeeId}
                    onChange={(e) =>
                      setFacultybyID((prev) => ({ ...prev, employeeId: e.target.value }))
                    }
                  />
                </div>

                {/* Select Course */}
                <div className="mb-3">
                  <label className="col-form-label">Select Department:</label>
                  <select
                    id="course"
                    className="form-select"
                    value={facultybyID.courseId}
                    onChange={(e) => {
                      const courseId = e.target.value;
                      setFacultybyID((prev) => ({
                        ...prev,
                        courseId,
                        subjects: []
                      }));
                    }}
                  >
                    <option value="">-- Select Department --</option>
                    {courses.map((course) => (
                      <option key={course._id} value={course._id}>
                        {course.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Select Subjects with react-select */}
                <div className="mb-3">
                  <label className="col-form-label">Select Subjects:</label>
                  <Select
                    isMulti
                    options={subjectOptions}
                    value={selectedSubjects}
                    onChange={(selectedOptions) => {
                      const values = selectedOptions.map(option => option.value);
                      setFacultybyID(prev => ({ ...prev, subjects: values }));
                    }}
                    className="basic-multi-select"
                    classNamePrefix="select"
                    placeholder="Select subjects..."
                  />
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
                <button
                  type="submit"
                  className="btn btn-primary"
                  data-bs-dismiss="modal"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Faculty;
