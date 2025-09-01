import React from "react";
import { Link } from 'react-router-dom';
import logo from '../../src/assets/logo.png';
import './login.css';

const Login = () => {
    const [username, setUsername] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [rememberMe, setRememberMe] = React.useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        window.location.href = '/home';
        // TODO: Implement login logic here
    };

    return (
        <div className="login-container">
             <img src={logo} alt='logo' className='h-5 w-25 '/>
            <h4>Home Maintenances Login</h4>
            <p>Log in to your account!</p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <input
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                    />
                </div>
                <div className="form-group">
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                    />
                </div>
                <div className="form-group">
                    <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(event) => setRememberMe(event.target.checked)}
                    />
                    <label>Remember Me</label>
                </div>
                <button className="button button1" type="submit">Login</button>
            </form>
        </div>
    );
};

export default Login;
