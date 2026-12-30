
import './App.css';
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom';

import Login from './pages/login';
import Signup from './pages/signup';
import Home from './pages/home';
import Dashboard from './pages/dashboard';
import Detection from './pages/detection';
import Report from './pages/report';
function App() {

    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Navigate to="/login" />} />

                <Route path="/login" element={<Login />} />

                <Route path="/signup" element={<Signup />} />

                <Route path="/home" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/detection" element={<Detection />} />
               <Route path="/report" element={<Report />} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
