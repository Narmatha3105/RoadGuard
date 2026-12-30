
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <header className="home-header">

            <div className="brand-logo">
                <div className="logo-box">R</div>
                <h1>RoadGuard</h1>
            </div>

            <nav>
                <Link to="/home">Home</Link>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/detection">Detection</Link>
                <Link to="/report">Reports</Link>
                <Link to="/login">Logout</Link>
            </nav>

        </header>
    );
}

export default Navbar;
