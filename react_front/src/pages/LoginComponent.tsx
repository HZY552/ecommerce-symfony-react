import React, { useState } from 'react';
import axios from 'axios';

const LoginComponent: React.FC = () => {
    const [userEmail,setUserEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async ()=> {
        console.log(userEmail + " " + password);
    }

    return (
        // change style
        <div>
            <input type="text" value={userEmail} onChange={e => setUserEmail(e.target.value)} placeholder="Username" />
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
            <button onClick={handleLogin}>Login</button>
        </div>
    )
};

export default LoginComponent;