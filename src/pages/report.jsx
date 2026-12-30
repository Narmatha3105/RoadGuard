
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar';

function Report() {

    const [formData, setFormData] = useState({
        location: '',
        defectType: '',
        severity: '',
        description: ''
    });

    const [reports, setReports] = useState([]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const newReport = {
            id: Date.now(),
            ...formData,
            status: 'Pending'
        };

        setReports([...reports, newReport]);

        setFormData({
            location: '',
            defectType: '',
            severity: '',
            description: ''
        });

        alert('Road defect reported successfully!');
    };

    return (
        <div className="dashboard-page">

            <Navbar />
            <main className="dashboard-container">

                <h2>Report Road Defect</h2>
                <p>Submit details about damaged roads.</p>

                <form
                    className="report-form"
                    onSubmit={handleSubmit}
                >

                    <label>Road Location</label>
                    <input
                        type="text"
                        name="location"
                        placeholder="Enter road location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                    />

                    <label>Defect Type</label>
                    <select
                        name="defectType"
                        value={formData.defectType}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select defect type</option>
                        <option value="Pothole">Pothole</option>
                        <option value="Road Crack">Road Crack</option>
                        <option value="Water Logging">Water Logging</option>
                        <option value="Damaged Road">Damaged Road</option>
                    </select>

                    <label>Severity</label>
                    <select
                        name="severity"
                        value={formData.severity}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select severity</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                        <option value="Critical">Critical</option>
                    </select>

                    <label>Description</label>
                    <textarea
                        name="description"
                        placeholder="Describe the road defect..."
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Submit Report
                    </button>

                </form>

                <section className="detection-table">
                    <h2>Submitted Reports</h2>

                    <table>
                        <thead>
                            <tr>
                                <th>Location</th>
                                <th>Defect</th>
                                <th>Severity</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {reports.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.location}</td>
                                    <td>{item.defectType}</td>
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

export default Report;
