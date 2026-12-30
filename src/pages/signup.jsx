
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Signup() {

    const navigate = useNavigate();

    const [data, setData] = useState({
        name: '',
        email: '',
        mobile: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (data.password !== data.confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        alert('Account created successfully!');
        navigate('/login');
    };

    return (
        <div className="login-page">

            <div className="login-card">

                <h1 className="logo">RoadGuard</h1>

                <p className="subtitle">
                    Smart Road Monitoring System
                </p>

                <h2>Create Account</h2>

                <form onSubmit={handleSubmit}>

                    <label>Full Name</label>
                    <input type="text" name="name"
                        placeholder="Enter your name"
                        value={data.name}
                        onChange={handleChange}
                        required />

                    <label>Email Address</label>
                    <input type="email" name="email"
                        placeholder="Enter your email"
                        value={data.email}
                        onChange={handleChange}
                        required />

                    <label>Mobile Number</label>
                    <input type="tel" name="mobile"
                        placeholder="Enter mobile number"
                        pattern="[0-9]{10}"
                        value={data.mobile}
                        onChange={handleChange}
                        required />

                    <label>Password</label>
                    <input type="password" name="password"
                        placeholder="Create password"
                        minLength="6"
                        value={data.password}
                        onChange={handleChange}
                        required />

                    <label>Confirm Password</label>
                    <input type="password" name="confirmPassword"
                        placeholder="Confirm password"
                        value={data.confirmPassword}
                        onChange={handleChange}
                        required />

                    <button type="submit">
                        Create Account
                    </button>

                </form>

                <p className="signup-link">
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>

            </div>

        </div>
    );
}

export default Signup;
