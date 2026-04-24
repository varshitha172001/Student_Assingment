import { useState } from "react";
import { getAllStudents } from "../services/studentService";
 
function GetAllStudents() {
  const [students, setStudents] = useState([]);
  const [loaded, setLoaded] = useState(false);
 
  const handleLoad = async () => {
    const role = localStorage.getItem("role");
    if(role !== "Admin"){
        setMsg("You don't access to this functionality");
        setMsgType("error");
        return;
    }
    try {

      const data = await getAllStudents();
      setStudents(data);
      setLoaded(true);
    } catch {
      setStudents([]);
    }
  };
 
  return (
    <div className="section">
      <h2>All Students</h2>
 
      <button className="btn-view" onClick={handleLoad}>
        Load Students
      </button>
 
      {loaded && students.length === 0 && (
        <p className="error-msg">No students found</p>
      )}
 
      {students.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Roll</th>
              <th>Course</th>
            </tr>
          </thead>
 
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.rollNumber}</td>
                <td>{s.course}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
 
export default GetAllStudents;