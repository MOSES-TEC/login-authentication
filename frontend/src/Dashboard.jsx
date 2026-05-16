import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <div style={{ padding: "50px" }}>

      <h1>Dashboard</h1>

      {
        token ? (
          <>
            <p>User Logged In</p>

            <button onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <p>Please Login</p>
        )
      }

    </div>
  );
}

export default Dashboard;