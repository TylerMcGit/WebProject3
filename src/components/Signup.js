import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {

    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [repeatPassword, setRepeatPassword] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (password !== repeatPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
            const response = await fetch("http://localhost:8080/signup", {
                method: "POST",
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    userName,
                    password
                })
            });

            const status = response.status;
            const responseJson = await response.json();
            console.log("responseJson:", responseJson);

            if (status === 201) {
                alert("Account created successfully!");
                navigate("/login");
            } else {
                alert("Signup failed. Try again.");
            }

        } catch (e) {
            alert(`Error: ${e.message}`);
        }
    };

    return (
        <div style={{ marginLeft: "30%", marginRight: "30%" }}>
            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label htmlFor="userName">Username:</label>
                    <input
                        className="form-control"
                        id="userName"
                        type="text"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                    />
                </div>

                <hr />

                <div className="form-group">
                    <label htmlFor="password">Password:</label>
                    <input
                        className="form-control"
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="repeatPassword">Repeat password:</label>
                    <input
                        className="form-control"
                        id="repeatPassword"
                        type="password"
                        value={repeatPassword}
                        onChange={(e) => setRepeatPassword(e.target.value)}
                    />
                </div>

                <hr />

                <input className="btn btn-primary" type="submit" value="Submit Data" />
                <input className="btn btn-secondary" type="reset" value="Reset Data" />

            </form>
        </div>
    );
};

export default Signup;
