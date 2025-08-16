import React, { useState } from 'react';
import Swal from 'sweetalert2';
import './Touch.css';
export default function Touch() {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (!name || !surname || !email || !message) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Please fill in all fields!',
        confirmButtonColor: '#ff4d4d',
        customClass: {
          popup: 'custom-swal-popup',
          title: 'custom-swal-title',
          confirmButton: 'custom-swal-btn'
        }
      });
    }
  else {
      Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: 'All inputs are filled!',
        confirmButtonColor: '#4CAF50',
        customClass: {
          popup: 'custom-swal-popup',
          title: 'custom-swal-title',
          confirmButton: 'custom-swal-btn'
        }
      });
    }
      };
  return (
    <div>
            <div className="touchbg">
                <h1>GET IN TOUCH</h1>
                <div className="inputfle">
                    <input type="text" name="" id="" placeholder='Name' value={name}
            onChange={(e) => setName(e.target.value)} />
                    <input type="text" name="" id="" placeholder='Surname' value={surname}
            onChange={(e) => setSurname(e.target.value)}/>
                </div>
                <div className="inputfiles2">
                  <input type="text" name="" id=""placeholder='Email' value={email}
            onChange={(e) => setEmail(e.target.value)}/><br />
                <input type="text" name="" id="" placeholder='Message' value={message}
            onChange={(e) => setMessage(e.target.value)}/><br /></div>
                <button onClick={handleSubmit}>Send</button>
                
            </div>

    </div>
  )
}
