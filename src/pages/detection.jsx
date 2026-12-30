
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar';
function Detection() {

    const detectionData = [
        {
            id: 1,
            location: 'Tirupur Main Road',
            type: 'Pothole',
            severity: 'Critical',
            confidence: '96%',
            status: 'Detected'
        },
        {
            id: 2,
            location: 'Avinashi Road',
            type: 'Road Crack',
            severity: 'Medium',
            confidence: '89%',
            status: 'Detected'
        },
        {
            id: 3,
            location: 'Perundurai Road',
            type: 'Pothole',
            severity: 'High',
            confidence: '93%',
            status: 'Detected'
        }
    ];

    return (
        <div className="dashboard-page">

            <Navbar />
            <main className="dashboard-container">

                <h2>Road Defect Detection</h2>

                <p>
                    Monitor and review detected road defects.
                </p>

                <div className="detection-info">

                    <div className="detection-box">
                        <h3>AI Detection System</h3>
                        <p>System Status</p>
                        <span className="online-status">
                            Demo Mode
                        </span>
                    </div>

                    <div className="detection-box">
                        <h3>Detection Technology</h3>
                        <p>ESP32-CAM + AI Model</p>
                    </div>

                </div>

                <section className="detection-table">

                    <h2>Detection Records</h2>

                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Location</th>
                                <th>Defect Type</th>
                                <th>Severity</th>
                                <th>Confidence</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {detectionData.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.id}</td>
                                    <td>{item.location}</td>
                                    <td>{item.type}</td>
                                    <td>{item.severity}</td>
                                    <td>{item.confidence}</td>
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

export default Detection;
