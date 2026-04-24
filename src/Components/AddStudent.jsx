import { useEffect, useState } from "react";
import { createStudent, getCourses } from "../services/studentService";
import { validateStudent } from "../utils/validation";
 
function AddStudent() {
  const [form, setForm] = useState({
    name: "",
    rollNumber: "",
    course: ""
  });
 
  const [courses, setCourses] = useState([]);
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("");
 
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
 
  const handleAdd = async () => {
    const role = localStorage.getItem("role");
    if(role !== "Admin"){
        setMsg("You don't access to this functionality");
        setMsgType("error");
        return;
    }
    const validationErrors = validateStudent(form);
 
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
 
    try {
      await createStudent(form);
 
      setMsg("Student Added Successfully");
      setMsgType("success");
 
      setForm({
        name: "",
        rollNumber: "",
        course: ""
      });
 
      setErrors({});
    } catch {
      setMsg("Error adding student");
      setMsgType("error");
    }
  };
 
  return (
    <div className="section">
      <h2>Add Student</h2>
 
      {/* Name */}
      <input
        type="text"
        placeholder="Enter Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />
      {errors.name && <p className="error-msg">{errors.name}</p>}
 
      {/* Roll Number */}
      <input
        type="text"
        placeholder="Enter Roll Number"
        value={form.rollNumber}
        onChange={(e) =>
          setForm({ ...form, rollNumber: e.target.value })
        }
      />
      {errors.rollNumber && (
        <p className="error-msg">{errors.rollNumber}</p>
      )}
 
      {/* Course Dropdown */}
      <select
        value={form.course}
        onChange={(e) =>
          setForm({ ...form, course: e.target.value })
        }
      >
        <option value="">Select Course</option>
 
        {courses.map((c) => (
          <option key={c.id} value={c.courseName}>
            {c.courseName}
          </option>
        ))}
      </select>
      {errors.course && (
        <p className="error-msg">{errors.course}</p>
      )}
 
      {/* Button */}
      <button className="btn-add" onClick={handleAdd}>
        Add Student
      </button>
 
      {/* Message */}
      {msg && (
        <p className={msgType === "error" ? "error-msg" : "success"}>
          {msg}
        </p>
      )}
    </div>
  );
}
 
export default AddStudent;
 