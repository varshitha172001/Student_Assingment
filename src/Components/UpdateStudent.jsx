import { useEffect, useState } from "react";
import { updateStudent, getCourses } from "../services/studentService";
import { validateStudent } from "../utils/validation";
 
function UpdateStudent() {
  const [form, setForm] = useState({
    id: "",
    name: "",
    rollNumber: "",
    course: ""
  });
 
  const [courses, setCourses] = useState([]);
  const [errors, setErrors] = useState({});
  const [updated, setUpdated] = useState(null);

  useEffect(() => {
    fetchCourses();
  }, []);
 
  const fetchCourses = async () => {
    try {
      const data = await getCourses();
      setCourses(data);
    } catch {
      setCourses([]);
    }
  };
 
  const handleUpdate = async () => {
    const role = localStorage.getItem("role");
    if(role !== "Admin"){
        setMsg("You don't access to this functionality");
        setMsgType("error");
        return;
    }
    const validationErrors = validateStudent(form);
 
  
    if (!form.id || form.id <= 0) {
      validationErrors.id = "Enter valid ID";
    }
 
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
 
    try {
      await updateStudent({
        id: Number(form.id),
        name: form.name,
        rollNumber: form.rollNumber,
        course: form.course
      });
 
      alert("✅ Student Updated Successfully");
 
      setUpdated(form);
      setErrors({});
    } catch {
      alert(" Update failed");
    }
  };
 
  return (
    <div className="section">
      <h2>Update Student</h2>
 

      <input
        type="number"
        placeholder="ID"
        value={form.id}
        onChange={(e) => setForm({ ...form, id: e.target.value })}
      />
      {errors.id && <p className="error-msg">{errors.id}</p>}
 

      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      {errors.name && <p className="error-msg">{errors.name}</p>}
 
     
      <input
        placeholder="Roll Number"
        value={form.rollNumber}
        onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
      />
      {errors.rollNumber && <p className="error-msg">{errors.rollNumber}</p>}
 

      <select
        value={form.course}
        onChange={(e) => setForm({ ...form, course: e.target.value })}
      >
        <option value="">Select Course</option>
 
        {courses.map((c) => (
          <option key={c.id} value={c.courseName}>
            {c.courseName}
          </option>
        ))}
      </select>
      {errors.course && <p className="error-msg">{errors.course}</p>}
 
      <button className="btn-update" onClick={handleUpdate}>
        Update
      </button>
 
      {updated && (
        <p className="success">
          Updated: {updated.name} ({updated.rollNumber})
        </p>
      )}
    </div>
  );
}
 
export default UpdateStudent;
