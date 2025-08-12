import axios from "axios"
import { useEffect, useState } from "react"


const CoreUIIcons = () => {
  const[subject,setSubject]=useState([]);
  const[courses,setCourses]=useState([]);

  useEffect(()=>{
   viewsubject();
   viewcourse();
  },[])

  const viewsubject=()=>{
       axios.get('http://localhost:5000/subject/viewsubject')
    .then((response)=>{
      setSubject(response.data)
    })
    .catch((error)=>{console.log("viewsub error",error)})
  }

  const viewcourse=()=>{
    axios.get("http://localhost:5000/course/viewcourse")
    .then((response)=>{
      setCourses(response.data)
    })
    .catch(error=>{console.log("fetch course error",error)})
  }
  return (
    <>
  <h1>View subject</h1>
  <table className="table table-striped mt-3">
    <thead>
      <tr>
      <th scope="col">Course</th>
      <th scope="col">SubjectName</th>
      <th scope="col">Semester</th>
      </tr>
    </thead>
<tbody>
          {subject.map((subjects) => (
            <tr key={subjects._id}>
              <td>
                { courses.find(course=>course._id===subjects.courseId)?.name || "no course" }
              </td>
              <td>{subjects.subjectname}</td>
              <td>{subjects.semester}</td>
            </tr>
          ))}
        </tbody>
  </table>
    </>
  )
}

export default CoreUIIcons
