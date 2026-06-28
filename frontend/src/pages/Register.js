import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import '../styles/Login.css';

function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {

    // Name Check

    if(name.trim() === ''){

      alert("Enter Full Name");

      return;
    }

    // Email Format Check

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){

      alert(
        "Invalid Email Format\n\nExample:\nabcde@gmail.com"
      );

      return;
    }

    // Password Format Check

    const passwordPattern =
    /^(?=.*[A-Z])(?=.*[@#$%^&+=])(?=.*[0-9]).{8,}$/;

    if(!passwordPattern.test(password)){

      alert(
        "Invalid Password Format\n\nPassword Must Contain:\n\n✔ One Capital Letter\n✔ One Special Character\n✔ Numerical Values\n✔ Minimum 8 Characters\n\nExample:\nAbcd@123"
      );

      return;
    }

    // Existing Users

    const existingUsers = JSON.parse(
      localStorage.getItem('users')
    ) || [];

    // New User

    const newUser = {
      id: Date.now(),
      name: name,
      email: email,
      password: password,
      approved:false
    };

    // Save User

    const updatedUsers = [
      ...existingUsers,
      newUser
    ];

    localStorage.setItem(
      'users',
      JSON.stringify(updatedUsers)
    );

    alert(
      "Registration Submitted\nWait For Admin Approval"
    );

    navigate('/');
  };

  return (

    <div className="login-container">

      <div className="login-box">

        <button
          onClick={() => navigate('/')}
          style={{
            background:'#0984e3',
            color:'white',
            marginBottom:'20px',
            padding:'10px',
            border:'none',
            borderRadius:'10px'
          }}
        >
          Back
        </button>

        <h1>Create Account</h1>

        <input
          type="text"
          placeholder="Enter Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleRegister}>
          Register
        </button>

      </div>

    </div>
  );
}

export default Register;