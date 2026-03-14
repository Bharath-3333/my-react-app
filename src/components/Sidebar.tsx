import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={styles.sidebar}>
      <h2 style={{color:"white"}}>Admin Panel</h2>

      <Link style={styles.link} to="/">Dashboard</Link>
      <Link style={styles.link} to="/users">Users</Link>
      <Link style={styles.link} to="/settings">Settings</Link>
    </div>
  );
}

const styles : any = {
  sidebar: {
    width: "200px",
    height: "100vh",
    background: "#2c3e50",
    display: "flex",
    flexDirection: "column",
    padding: "20px",
    gap: "20px"
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "18px"
  }
};

export default Sidebar;