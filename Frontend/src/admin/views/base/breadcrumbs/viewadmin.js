import axios from "axios";
import { useEffect, useState } from "react";

export default function Viewadmin() {
  const [admin, setAdmin] = useState([]);
  const [update,setUpdate] = useState({name:"",email:""})

  useEffect(() => {
    axios
      .get("http://localhost:5000/auth/alladmin")
      .then((response) => {
        setAdmin(response.data);
      })
      .catch((error) => {
        console.log("view admin error", error);
      });
      Updateadmin();
  }, []);

  const Updateadmin=(id)=>{
    axios.put(`http://localhost:5000/auth/updateadmin/${id}`,update)
    .then((response)=>{
      console.log(response)
      setUpdate(response.data)
      alert("data updated")
      location.reload();
    })
    .catch(error=>{console.log("update admin error",error)})
  }

  return (
    <>
      <h1>All Admin</h1>
      <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">CreatedAt</th>
            <th scope="col">Actions</th> 
          </tr>
        </thead>
        <tbody>
          {admin.map((alladmin) => (
            <tr key={alladmin._id}>
              <td>{alladmin.name}</td>
              <td>{alladmin.email}</td>
              <td>{alladmin.createdAt}</td>
              <td>
                <button
                  type="button"
                  className="btn btn-primary me-2"
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModal"
                  onClick={()=>setUpdate(alladmin)}
                >
                  Update
                </button>
                <button className="btn btn-danger">Delete</button>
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
                Update Admin
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form onSubmit={Updateadmin}>
                <div className="form-group mb-3">
                  <label className="col-form-label"> Name:</label>
                  <input
                    type="text"
                    className="form-control"
                    value={update.name}
                    onChange={(e)=>setUpdate({...update,name:e.target.value})}
                  />
                </div>
                <div className="form-group mb-3">
                  <label className="col-form-label">Email:</label>
                  <input
                    type="text"
                    className="form-control"
                    value={update.email}
                    onChange={(e)=>setUpdate({...update,email:e.target.value})}
                  />
                </div>
              <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                Close
              </button>
              <button type="submit" className="btn btn-primary" data-bs-dismiss="modal" >
                Save 
              </button>
            </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
