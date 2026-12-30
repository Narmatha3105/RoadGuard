
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar';

function Home() {

    return (
        <div className="home-page">

            <Navbar />

            <section className="home-content">

                <p>ROAD MONITORING SYSTEM</p>

                <h2>Welcome to RoadGuard!</h2>

                <p>
                    Monitor road conditions and detect defects
                    to make roads safer.
                </p>

                <Link to="/dashboard" className="home-button">
                    View Dashboard
                </Link>

            </section>

        </div>
    );
}

export default Home;
