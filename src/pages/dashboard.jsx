
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar';

function Dashboard() {

    const stats = [
        {
            title: 'Total Defects',
            count: 248,
            description: 'Road defects detected'
        },
        {
            title: 'Critical Defects',
            count: 42,
            description: 'Needs immediate attention'
        },
        {
            title: 'Resolved Defects',
            count: 156,
            description: 'Successfully repaired'
        },
        {
            title: 'Pending Reports',
            count: 50,
            description: 'Waiting for action'
        }
    ];

    const detections = [
        {
            id: 1,
            location: 'Tirupur Main Road',
            type: 'Pothole',
            severity: 'Critical',
            status: 'Pending'
        },
        {
            id: 2,
            location: 'Avinashi Road',
            type: 'Crack',
            severity: 'Medium',
            status: 'Resolved'
        },
        {
            id: 3,
            location: 'Perundurai Road',
            type: 'Pothole',
            severity: 'High',
            status: 'Pending'
        }
    ];

    return (
        <div className="dashboard-page">

            <Navbar />

            <main className="dashboard-container">

                <h2>Dashboard Overview</h2>
                <p>Monitor road defects and repair activities.</p>

                <div className="stats-grid">

                    {stats.map((item) => (
                        <div className="stat-card" key={item.title}>
                            <h3>{item.title}</h3>
                            <h1>{item.count}</h1>
                            <p>{item.description}</p>
                        </div>
                    ))}

                </div>

                <section className="detection-table">

                    <h2>Recent Road Detections</h2>

                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Location</th>
                                <th>Defect Type</th>
                                <th>Severity</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {detections.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.id}</td>
                                    <td>{item.location}</td>
                                    <td>{item.type}</td>
                                    <td>{item.severity}</td>
                                    <td>{item.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                </section>

            </main>

        </div>
    );
}

export default Dashboard;
