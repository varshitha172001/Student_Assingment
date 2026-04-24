import { useEffect, useState } from "react";
import Sidebar from "./Components/Sidebar";
import AddStudent from "./Components/AddStudent";
import UpdateStudent from "./Components/UpdateStudent";
import GetStudentById from "./Components/GetStudentById";
import DeleteStudent from "./Components/DeleteStudent";
import GetAllStudents from "./Components/GetAllStudents";
import Login from "./Components/Login";
import Register from "./Components/Register";
import "./App.css";
 
function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [page, setPage] = useState("login");
  const [active, setActive] = useState("add");
 
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (token) {
      setIsAuth(true);
    }

    if (role === "Admin"){
        setActive("add");
    }else{
        setActive("search");
    }
  }, []);
 
  if (!isAuth) {
    return page === "login" ? (
      <Login setIsAuth={setIsAuth} setPage={setPage} />
    ) : (
      <Register setPage={setPage} />
    );
  }
 
  const renderComponent = () => {
    switch (active) {
      case "add":
        return <AddStudent />;
      case "update":
        return <UpdateStudent />;
      case "search":
        return <GetStudentById />;
      case "delete":
        return <DeleteStudent />;
      case "view":
        return <GetAllStudents />;
      default:
        return <AddStudent />;
    }
  };
 
  return (
    <div className="app-container">
      <Sidebar
        active={active}
        setActive={setActive}
        setIsAuth={setIsAuth}
      />
 
      <div className="main-content">
        <h1 className="app-title">Student Management System</h1>
        {renderComponent()}
      </div>
    </div>
  );
}
 
export default App;