import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = (props) => {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const { handleLogin } = props
    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        try {
        event.preventDefault();
        handleLogin(true);
        const response = await fetch('http://localhost:8080/login', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({userName, password})
        });
        const status = response.status;
        const responseJson = await response.json();
        console.log('responseJson', responseJson);
        if (status === 200) {
            navigate('/')
        } else {
            alert ('Incorrect credentials')
        }

    } catch (e) {
        alert('Error: ${e.message}');
    }
}

    return (
        <>
        <div style={{ marginLeft: '30%', marginRight: '30%' }}>
            <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label for="firstName">Username:</label>
                <input className="form-control" id="firstName" name="firstName" type="text" value={userName} onChange={(e) => setUserName(e.target.value)} />
            </div>
            <hr/>
            <div className="form-group">
                <label for="password">Password:</label>
                <input className="form-control" id="password" name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
            </div>
            <hr/>
            <button className="btn btn-primary" type="button" onClick={event => handleSubmit(event)}>Login</button>
            </form>
        </div>
        </>
    );
}
export default Login;