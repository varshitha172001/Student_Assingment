import { useState } from "react";
import { getStudentById } from "../services/studentService";
 
function GetStudentById() {
  const [id, setId] = useState("");
  const [student, setStudent] = useState(null);
  const [msg, setMsg] = useState("");
 
  const handleSearch = async () => {
    if (!id || id <= 0) {
      setMsg(" Enter valid ID");
      return;
    }
 
    try {
      const data = await getStudentById(id);
      setStudent(data);
      setMsg("");
    } catch(err) {
      if (err.response && err.response.status === 403){
        setMsg("You don't have access to this functionality");
      }else{
        setMsg(" Student not found");
      }
      setStudent(null);
    }
 
    setId("");
  };
 
  return (
    <div className="section">
      <h2>Search Student</h2>
 
      <input
        type="number"
        placeholder="Enter ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
 
      <button className="btn-search" onClick={handleSearch}>
        Search
      </button>
 
      {msg && <p className="error-msg">{msg}</p>}
 
      {student && (
        <div className="result-box">
          <h4>Student Details</h4>
          <p><b>ID:</b> {student.id}</p>
          <p><b>Name:</b> {student.name}</p>
          <p><b>Roll:</b> {student.rollNumber}</p>
          <p><b>Course:</b> {student.course}</p>
        </div>
      )}
    </div>
  );
}
 
export default GetStudentById;