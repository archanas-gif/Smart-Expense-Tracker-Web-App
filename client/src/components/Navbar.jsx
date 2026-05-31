import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-dark bg-primary px-4">
      <h3 className="text-white m-0">
        Expense Tracker
      </h3>

      <button
        className="btn btn-danger"
        onClick={logout}
      >
        Logout
      </button>
    </nav>
  );
}

export default Navbar;