import { useEffect, useState } from "react"
import axios from "axios";


export default function Viewfaculty(){

    const[viewfaculty,setViewfaculty]=useState([]);
    const[subject,setSubject]=useState([]);
    const[course,setCourses]=useState([]);

    useEffect(()=>{
        axios.get("http://localhost:5000/faculty/viewfaculty")
        .then((response)=>{
            setViewfaculty(response.data)
        })
        .catch((error)=>{console.log("viewfaculty error",error)})
        viewSubject();
        fetchCourses();
    },[])

    const viewSubject=()=>{
        axios.get('http://localhost:5000/subject/viewsubject')
        .then(response=>{
            setSubject(response.data)
        })
        .catch(error=>{
            console.log("viewsubject error",error)
        })
    }

     const fetchCourses = async () => {
    try {
      const response = await axios.get('http://localhost:5000/course/viewcourse');
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };
    return(
        <>
        <h1>View Faculty</h1>
               <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th scope="col">EmployeeID</th>
            <th scope="col">Department</th>
            <th scope="col">Subject</th>
            <th scope="col">Actions</th>

          </tr>
        </thead>
        <tbody>
          {viewfaculty.map((faculty) => (
            <tr key={faculty._id}>
              <td>{faculty.employeeId}</td>
              <td>{course.find(courses=>courses._id === faculty.courseId)?.name}</td>
              <td>{subject.filter(sub=>faculty.subjects.includes(sub._id)).map(sub=>sub.subjectname).join(",")}</td>
              <td>
                <button
                  type="button"
                  className="btn btn-primary me-2"
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModal"
                >
                  Update
                </button>
                <button className="btn btn-danger">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
        </>
    )
}