import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Registration = () => {
  const navigate=useNavigate();
  // const [data,setData]=useState(null);
  const [formdata, SetFormData] = useState({
    fname: "",
    lname: "",
    email: "",
    pass: "",
    conformpass: "",
  });

  const [errors, setErrors] = useState({});
  const [valid, setValid] = useState(true);

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log("submit clicked");
    console.log(formdata); ///for checking enterd  data

    let isvalid = true;
    const validatioError = {};

    if (formdata.fname.trim() === "" || formdata.fname === null) {
      isvalid = false;
      validatioError.fname = "first name required";
    }

    if (formdata.lname === "" || formdata.lname === null) {
      isvalid = false;
      validatioError.lname = "last name required";
    }

    if (formdata.email === "" || formdata.email === null) {
      isvalid = false;
      validatioError.email = "email required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formdata.email)) {
      isvalid = false;
      validatioError.email = "not valid email";
    }

    if (formdata.pass === "" || formdata.pass === null) {
      isvalid = false;
      validatioError.pass = "password  required";
    } else if (formdata.pass.length < 6) {
      isvalid = false;
      validatioError.pass = "password length atleast 6 char";
    }
    if (formdata.conformpass === "" || formdata.conformpass === null) {
      isvalid = false;
      validatioError.conformpass = "password must be enterd";
    } else if (formdata.conformpass !== formdata.pass) {
      isvalid = false;
      validatioError.conformpass = "Passwords do not match";
    }

    setValid(isvalid);
    setErrors(validatioError);

    if(
      Object.keys(validatioError).length === 0) //main part validationErrors will only have lengthwhen there are any errorspresent
      {
      try {
        const response = await axios.post("http://localhost:5000/users", formdata, );  //posting the enter data into local  json [formdata]
     
          // setData(response.data);  //for diaplying the enterd data in this screen


        //  navigate('/login',{state:response.data}) //navigate to login after registration and also pass the data to log in for dipalying the fname
            navigate('/login') 

        console.log(response.data);

        alert("registration success");
      } catch (err) {
        console.log(err);
        alert("registration failed");
      }
    }
  }; //handle submit end here  -----imp this handles everything here

  return (
    <>
      <h1>Registration</h1>
      {valid ?(<></>) : (
        <span className="error">
          {errors.fname} {errors.lname} {errors.email} {errors.pass}{" "}
          {errors.conformpass}
        </span>
      )
      }
      {/* {data &&
      <div>

      <p>{data.fname}</p>
      <p>{data.email}</p>

      </div>
      
      } */}

      <form onSubmit={handleSubmit}>
        <label>First Name:</label>
        <input
          type="text"
          name="firstName"
          placeholder="Enter first name"
          onChange={(event) =>
            SetFormData({ ...formdata, fname: event.target.value })
          }
        />
        <br />
        <br />

        <label>Last Name:</label>
        <input
          type="text"
          name="lastName"
          placeholder="Enter last name"
          onChange={(event) =>
            SetFormData({ ...formdata, lname: event.target.value })
          }
        />
        <br />
        <br />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          onChange={(event) =>
            SetFormData({ ...formdata, email: event.target.value })
          }
        />
        <br />
        <br />

        <label>Password:</label>
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          onChange={(event) =>
            SetFormData({ ...formdata, pass: event.target.value })
          }
        />
        <br />
        <br />

        <label>Confirm Password:</label>
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm password"
          onChange={(event) =>
            SetFormData({ ...formdata, conformpass: event.target.value })
          }
        />
        <br />
        <br />

        <button type="submit">Register</button>
      </form>
    </>
  );
};

export default Registration;
