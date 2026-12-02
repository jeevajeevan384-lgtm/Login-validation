import axios from "axios";
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";


const Login = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  // const loc=useLocation();   //for Accessing data from the registration to display fname 
  // const locData=loc.state;
  const [errors, setErrors] = useState({});
  const [valid, setValid] = useState(true);
  const navigate=useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    let isvalid = true;
    const validatioError = {};

    if (data.email === "" || data.email === null) {
      isvalid = false;
      validatioError.email = "email required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      isvalid = false;
      validatioError.email = "not valid email";
    }

    if (data.password === "" || data.password === null) {
      isvalid = false;
      validatioError.password = "password  required";
    } else if (data.password.length < 6) {
      isvalid = false;
      validatioError.password = "password length atleast 6 char";
    }

    setValid(isvalid);
    setErrors(validatioError);
    if (!isvalid) {
      return;
    }

    const response = await axios.get("http://localhost:5000/users");
    const user = response.data.find((user) => {
      return user.email === data.email && user.pass === data.password;
    });
    if (user) {
      alert("LOGGED INN");
      navigate('/dash', {state: user})   //passed user data in sate to recive in dashboard using useLocation() for diplaying the user name 
    } else {
      alert("invalid");
    }


  };
  return (
    <form onSubmit={handleSubmit}>

      {/* {locData && 
        <h1>eneter again {locData?.fname}</h1>
      } */}
      <label>Email:</label>
      <input
        type="email"
        name="email"
        placeholder="Enter email"
        onChange={(event) => setData({ ...data, email: event.target.value })}
      />
      <br />
      <br />

      <label>Password:</label>
      <input
        type="password"
        name="password"
        placeholder="Enter password"
        onChange={(event) => setData({ ...data, password: event.target.value })}
      />
      <br />
      <br />
      <button type="submit">LOG IN</button>

      <h4>
        Dont have account <Link to="/registration">REGISTER</Link>
      </h4>
    </form>
  );
};

export default Login;
