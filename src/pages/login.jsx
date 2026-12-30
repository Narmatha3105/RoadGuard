
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {

    const navigate = useNavigate();

    const [data, setData] = useState({
        email: '',
        password: ''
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

        alert('Login successful!');
        navigate('/home');
    };

    return (
        <div className="login-page">

            <div className="login-card">

                <h1 className="logo">RoadGuard</h1>

                <p className="subtitle">
                    Smart Road Monitoring System
                </p>

                <h2>Welcome Back!</h2>

                <p className="description">
                    Login to access your account
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Email Address</label>

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={data.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={data.password}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Login
                    </button>

                </form>

                <p className="signup-link">
                    Don't have an account?
                    <Link to="/signup"> Sign Up</Link>
                </p>

            </div>

        </div>
    );
}

export default Login;
