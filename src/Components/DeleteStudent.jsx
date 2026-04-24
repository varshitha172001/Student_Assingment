import { useState } from "react";
import { deleteStudent } from "../services/studentService";
 
function DeleteStudent() {
  const [id, setId] = useState("");
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("");
 
  const handleDelete = async () => {
    const role = localStorage.getItem("role");
    if(role !== "Admin"){
        setMsg("You don't access to this functionality");
        setMsgType("error");
        return;
    }
    if (!id || id <= 0) {
      setMsg("Enter a valid positive ID");
      setMsgType("error");
      return;
    }
 
    try {
      await deleteStudent(id);
      setMsg("Student deleted successfully");
      setMsgType("success");
      setId("");
    } catch {
      setMsg("Delete failed");
      setMsgType("error");
    }
  };
 
  return (
    <div className="section">
      <h2>Delete Student</h2>
 
      <input
        type="number"
        placeholder="Enter ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
 
      <button className="btn-delete" onClick={handleDelete}>
        Delete
      </button>
 
      {msg && (
        <p className={msgType === "error" ? "error-msg" : "success"}>
          {msg}
        </p>
      )}
    </div>
  );
}
 
export default DeleteStudent;
