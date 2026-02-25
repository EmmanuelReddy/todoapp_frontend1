import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav style={navStyle}>
      <div>
        <Link to="/dashboard" style={logoStyle}>
          TaskManager
        </Link>
      </div>

      <div>
        {user ? (
          <>
            <span style={{ marginRight: "15px" }}>
              {user.name}
            </span>
            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/" style={linkStyle}>Login</Link>
            <Link to="/register" style={linkStyle}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 40px",
  backgroundColor: "#111",
  color: "#fff"
};

const logoStyle = {
  textDecoration: "none",
  color: "#fff",
  fontWeight: "bold",
  fontSize: "20px"
};

const linkStyle = {
  marginLeft: "15px",
  color: "#fff",
  textDecoration: "none"
};

export default Navbar;
