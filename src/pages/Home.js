import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <nav className="navbar navbar-dark bg-dark px-4">
        <span className="navbar-brand">My App</span>
        <Link to="/" className="btn btn-outline-light">
          Logout
        </Link>
      </nav>

      <div className="container mt-5 text-center">
        <h1>Welcome 🎉</h1>
        <p className="lead">You are logged in successfully.</p>
      </div>
    </>
  );
}

export default Home;
