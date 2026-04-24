function Sidebar({ active, setActive, setIsAuth }) {
  const role = localStorage.getItem("role")?.trim().toLocaleLowerCase();
 
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setIsAuth(false);
  };
 
  return (
    <div className="sidebar">
      <h2>Student</h2>
 
      
      {role === "admin" && (
        <>
          <button
            className={active === "add" ? "active" : ""}
            onClick={() => setActive("add")}
          >
            Add
          </button>
 
          <button
            className={active === "update" ? "active" : ""}
            onClick={() => setActive("update")}
          >
            Update
          </button>
 
          <button
            className={active === "delete" ? "active" : ""}
            onClick={() => setActive("delete")}
          >
            Delete
          </button>
 
          <button
            className={active === "view" ? "active" : ""}
            onClick={() => setActive("view")}
          >
            View All
          </button>
        </>
      )}
 
      {/* {role === "User" && ( */}
      <button
        className={active === "search" ? "active" : ""}
        onClick={() => setActive("search")}
      >
        Search
      </button>
      {/* )} */}
 
      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}
export default Sidebar;