import {Link, Outlet} from "react-router-dom";
import React from "react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = (props) => {
    const { handleLogin } = props;

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [address1, setAddress1] = useState("");
    const [address2, setAddress2] = useState("");
    const [city, setCity] = useState("");
    const [stateCode, setStateCode] = useState("");
    const [zipcode, setZipcode] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [email, setEmail] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const response = await fetch('http://localhost:8080/account', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({   
                firstName,
                lastName,
                address1,
                address2,
                city,
                stateCode,
                zipcode,
                phoneNumber,
                email
            })
            });

            const status = response.status;
            const responseJson = await response.json();
            console.log('responseJson', responseJson);

            if (status === 201) {
                handleLogin(true);
                navigate('/');
            } else {
                alert('Incorrect credentials');
            }

        } catch (e) {
            alert(`Error: ${e.message}`);
        }
    };
}

const Account = () => {


    return (
        <div style={{ marginLeft: '30%', marginRight: '30%' }}>
            <form>
                <div className="form-group">
                    <label htmlFor="firstName">First name:</label>
                    <input 
                        className="form-control" 
                        id="firstName"
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="lastName">Last name:</label>
                    <input 
                        className="form-control" 
                        id="lastName"
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="address1">Address Line 1:</label>
                    <input 
                        className="form-control" 
                        id="address1"
                        type="text"
                        value={address1}
                        onChange={(e) => setAddress1(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="address2">Address Line 2:</label>
                    <input 
                        className="form-control"
                        id="address2"
                        type="text"
                        value={address2}
                        onChange={(e) => setAddress2(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="city">City:</label>
                    <input 
                        className="form-control"
                        id="city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="state">State:</label>
                    <select 
                        id="state" 
                        name="state"
                        value={stateCode}
                        onChange={(e) => setStateCode(e.target.value)}
                    >
                        <option value="">Pick a State</option>
                        <option value="AL">Alabama</option>
                        <option value="AK">Alaska</option>
                        <option value="AZ">Arizona</option>
                        <option value="AR">Arkansas</option>
                        <option value="CA">California</option>
                        <option value="CO">Colorado</option>
                        <option value="CT">Connecticut</option>
                        <option value="DE">Delaware</option>
                        <option value="FL">Florida</option>
                        <option value="GA">Georgia</option>
                        <option value="HI">Hawaii</option>
                        <option value="ID">Idaho</option>
                        <option value="IL">Illinois</option>
                        <option value="IN">Indiana</option>
                        <option value="IA">Iowa</option>
                        <option value="KS">Kansas</option>
                        <option value="KY">Kentucky</option>
                        <option value="LA">Louisiana</option>
                        <option value="ME">Maine</option>
                        <option value="MD">Maryland</option>
                        <option value="MA">Massachusetts</option>
                        <option value="MI">Michigan</option>
                        <option value="MN">Minnesota</option>
                        <option value="MS">Mississippi</option>
                        <option value="MO">Missouri</option>
                        <option value="MT">Montana</option>
                        <option value="NE">Nebraska</option>
                        <option value="NV">Nevada</option>
                        <option value="NH">New Hampshire</option>
                        <option value="NJ">New Jersey</option>
                        <option value="NM">New Mexico</option>
                        <option value="NY">New York</option>
                        <option value="NC">North Carolina</option>
                        <option value="ND">North Dakota</option>
                        <option value="OH">Ohio</option>
                        <option value="OK">Oklahoma</option>
                        <option value="OR">Oregon</option>
                        <option value="PA">Pennsylvania</option>
                        <option value="RI">Rhode Island</option>
                        <option value="SC">South Carolina</option>
                        <option value="SD">South Dakota</option>
                        <option value="TN">Tennessee</option>
                        <option value="TX">Texas</option>
                        <option value="UT">Utah</option>
                        <option value="VT">Vermont</option>
                        <option value="VA">Virginia</option>
                        <option value="WA">Washington</option>
                        <option value="WV">West Virginia</option>
                        <option value="WI">Wisconsin</option>
                        <option value="WY">Wyoming</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="zipcode">ZipCode:</label>
                    <input 
                        className="form-control"
                        id="zipcode"
                        type="text"
                        value={zipcode}
                        onChange={(e) => setZipcode(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="phoneNumber">Phone Number:</label>
                    <input 
                        className="form-control"
                        id="phoneNumber"
                        type="text"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input 
                        className="form-control"
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <input className="btn btn-primary" type="submit" value="Submit Data" />
                <input className="btn btn-secondary" type="reset" value="Reset Data" />
            </form>
        </div>
    )
};

export default Account;
