import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

function AdminDashboard() {

  const navigate = useNavigate();

  const [screen,setScreen] =
  useState('home');

  const [adminFiles,setAdminFiles] =
  useState([]);

  const [selectedFile,setSelectedFile] =
  useState(null);

  const [enableExpiry,setEnableExpiry] =
  useState(false);

  const [expiryDate,setExpiryDate] =
  useState('');

  const [expiryTime,setExpiryTime] =
  useState('');

  const [enablePassword,setEnablePassword] =
  useState(false);

  const [filePassword,setFilePassword] =
  useState('');

  useEffect(() => {

    const role =
    localStorage.getItem('role');

    if(role !== 'admin'){

      navigate('/');
    }

    const storedAdminFiles =
    JSON.parse(
      localStorage.getItem('adminFiles')
    ) || [];

    setAdminFiles(storedAdminFiles);

  }, [navigate]);

  // LOGOUT

  const logout = () => {

    localStorage.removeItem('role');

    navigate('/');
  };

  // ADMIN FILE UPLOAD

  const submitAdminFile = () => {

    if(!selectedFile){

      alert("Select File");

      return;
    }

    const reader =
    new FileReader();

    reader.readAsDataURL(
      selectedFile
    );

    reader.onload = () => {

      const currentDate =
      new Date();

      const fileData = {

        name:selectedFile.name,

        url:reader.result,

        uploadDate:
        currentDate.toLocaleDateString(),

        uploadTime:
        currentDate.toLocaleTimeString(
          'en-US',
          {
            hour:'2-digit',
            minute:'2-digit',
            second:'2-digit',
            hour12:true
          }
        ),

        expiryDate:
        enableExpiry
        ? expiryDate
        : null,

        expiryTime:
        enableExpiry
        ? expiryTime
        : null,

        password:
        enablePassword
        ? filePassword
        : null
      };

      const updatedFiles = [
        ...adminFiles,
        fileData
      ];

      setAdminFiles(updatedFiles);

      localStorage.setItem(
        'adminFiles',
        JSON.stringify(updatedFiles)
      );

      alert("Admin File Uploaded");

      setSelectedFile(null);

      setEnableExpiry(false);

      setExpiryDate('');

      setExpiryTime('');

      setEnablePassword(false);

      setFilePassword('');

    };

  };

  // DELETE FILE

  const deleteAdminFile = (index) => {

    const updatedFiles =
    adminFiles.filter(
      (_,i) => i !== index
    );

    setAdminFiles(updatedFiles);

    localStorage.setItem(
      'adminFiles',
      JSON.stringify(updatedFiles)
    );

    alert("File Deleted");
  };

  // CHANGE EXPIRY

  const changeExpiry = (index) => {

    const newDate = prompt(
      "Enter New Expiry Date",
      adminFiles[index].expiryDate || ""
    );

    const newTime = prompt(
      "Enter New Expiry Time",
      adminFiles[index].expiryTime || ""
    );

    if(!newDate || !newTime){

      return;
    }

    const updatedFiles =
    [...adminFiles];

    updatedFiles[index].expiryDate =
    newDate;

    updatedFiles[index].expiryTime =
    newTime;

    setAdminFiles(updatedFiles);

    localStorage.setItem(
      'adminFiles',
      JSON.stringify(updatedFiles)
    );

    alert("Expiry Updated");
  };

  // HOME

  if(screen === 'home'){

    return (

      <div style={{
        minHeight:'100vh',
        background:'#0f172a',
        color:'white',
        padding:'30px'
      }}>

        <div style={{
          display:'flex',
          justifyContent:'space-between',
          alignItems:'center'
        }}>

          <h1>Admin Dashboard</h1>

          <button
            onClick={logout}
            style={{
              background:'#d63031',
              color:'white',
              padding:'10px',
              border:'none',
              borderRadius:'10px'
            }}
          >
            Logout
          </button>

        </div>

        <br/><br/>

        <div style={{
          display:'flex',
          gap:'20px'
        }}>

          <button
            onClick={() =>
              setScreen('adminUploads')
            }
            style={{
              background:'#0984e3',
              color:'white',
              padding:'12px 20px',
              border:'none',
              borderRadius:'10px'
            }}
          >
            Admin Uploaded
          </button>

          <button
            onClick={() =>
              setScreen('userUploads')
            }
            style={{
              background:'#00b894',
              color:'white',
              padding:'12px 20px',
              border:'none',
              borderRadius:'10px'
            }}
          >
            User Uploads
          </button>

          <button
            onClick={() =>
              setScreen('approval')
            }
            style={{
              background:'#fdcb6e',
              color:'black',
              padding:'12px 20px',
              border:'none',
              borderRadius:'10px'
            }}
          >
            Approval Requests
          </button>

        </div>

      </div>
    );
  }

  // ADMIN UPLOADS

  if(screen === 'adminUploads'){

    return (

      <div style={{
        minHeight:'100vh',
        background:'#0f172a',
        color:'white',
        padding:'30px'
      }}>

        <button
          onClick={() =>
            setScreen('home')
          }
          style={{
            background:'#0984e3',
            color:'white',
            padding:'10px',
            border:'none',
            borderRadius:'10px'
          }}
        >
          Back
        </button>

        <br/><br/>

        <h1>Admin Uploaded Files</h1>

        <br/><br/>

        {/* UPLOAD FILE */}

        <div style={{
          background:'#1e293b',
          padding:'20px',
          borderRadius:'15px',
          marginBottom:'30px'
        }}>

          <h2>Upload File</h2>

          <br/>

          <input
            type="file"
            onChange={(e)=>
              setSelectedFile(
                e.target.files[0]
              )
            }
          />

          <br/><br/>

          <label>

            <input
              type="checkbox"
              checked={enableExpiry}
              onChange={(e)=>
                setEnableExpiry(
                  e.target.checked
                )
              }
            />

            &nbsp;
            Add Expiry Link

          </label>

          <br/><br/>

          {
            enableExpiry && (

              <div>

                <input
                  type="date"
                  value={expiryDate}
                  onChange={(e)=>
                    setExpiryDate(
                      e.target.value
                    )
                  }
                />

                <br/><br/>

                <input
                  type="time"
                  value={expiryTime}
                  onChange={(e)=>
                    setExpiryTime(
                      e.target.value
                    )
                  }
                />

              </div>
            )
          }

          <br/><br/>

          <label>

            <input
              type="checkbox"
              checked={enablePassword}
              onChange={(e)=>
                setEnablePassword(
                  e.target.checked
                )
              }
            />

            &nbsp;
            Set Password

          </label>

          <br/><br/>

          {
            enablePassword && (

              <input
                type="password"
                placeholder="Enter Password"
                value={filePassword}
                onChange={(e)=>
                  setFilePassword(
                    e.target.value
                  )
                }
              />
            )
          }

          <br/><br/>

          <button
            onClick={submitAdminFile}
            style={{
              background:'#00b894',
              color:'white',
              padding:'10px 20px',
              border:'none',
              borderRadius:'10px'
            }}
          >
            Upload File
          </button>

        </div>

        {/* ADMIN FILES */}

        {
          adminFiles.map((file,index)=>(

            <div
              key={index}
              style={{
                background:'#1e293b',
                padding:'20px',
                borderRadius:'15px',
                marginBottom:'20px'
              }}
            >

              <h3>{file.name}</h3>

              <p>Date: {file.uploadDate}</p>

              <p>Time: {file.uploadTime}</p>

              <p>
                Expiry Date:
                {
                  file.expiryDate ||
                  "No Expiry"
                }
              </p>

              <p>
                Expiry Time:
                {
                  file.expiryTime ||
                  "No Expiry"
                }
              </p>

              <br/>

              <button
                onClick={() =>
                  window.open(
                    file.url,
                    '_blank'
                  )
                }
                style={{
                  background:'#00b894',
                  color:'white',
                  padding:'10px',
                  border:'none',
                  borderRadius:'10px',
                  marginRight:'10px'
                }}
              >
                Access File
              </button>

              <button
                onClick={() =>
                  changeExpiry(index)
                }
                style={{
                  background:'#fdcb6e',
                  color:'black',
                  padding:'10px',
                  border:'none',
                  borderRadius:'10px',
                  marginRight:'10px'
                }}
              >
                Change Expiry
              </button>

              <button
                onClick={() =>
                  deleteAdminFile(index)
                }
                style={{
                  background:'#d63031',
                  color:'white',
                  padding:'10px',
                  border:'none',
                  borderRadius:'10px'
                }}
              >
                Delete File
              </button>

            </div>
          ))
        }

      </div>
    );
  }

  // USER UPLOADS

  if(screen === 'userUploads'){

    const storedUserFiles =
    JSON.parse(
      localStorage.getItem('userFiles')
    ) || [];

    return (

      <div style={{
        minHeight:'100vh',
        background:'#0f172a',
        color:'white',
        padding:'30px'
      }}>

        <button
          onClick={() =>
            setScreen('home')
          }
          style={{
            background:'#0984e3',
            color:'white',
            padding:'10px',
            border:'none',
            borderRadius:'10px'
          }}
        >
          Back
        </button>

        <br/><br/>

        <h1>User Uploads</h1>

        <br/><br/>

        {
          storedUserFiles.length === 0 ? (

            <h3>No User Uploads</h3>

          ) : (

            storedUserFiles.map((file,index)=>(

              <div
                key={index}
                style={{
                  background:'#1e293b',
                  padding:'20px',
                  borderRadius:'15px',
                  marginBottom:'20px'
                }}
              >

                <h3>{file.name}</h3>

                <p>
                  User Email:
                  {file.userEmail}
                </p>

                <p>
                  Upload Date:
                  {file.uploadDate}
                </p>

                <p>
                  Upload Time:
                  {file.uploadTime}
                </p>

                <br/>

                <button
                  onClick={() =>
                    window.open(
                      file.url,
                      '_blank'
                    )
                  }
                  style={{
                    background:'#00b894',
                    color:'white',
                    padding:'10px',
                    border:'none',
                    borderRadius:'10px'
                  }}
                >
                  Access File
                </button>

              </div>
            ))
          )
        }

      </div>
    );
  }

  // APPROVAL

  if(screen === 'approval'){

    return (

      <div style={{
        minHeight:'100vh',
        background:'#0f172a',
        color:'white',
        padding:'30px'
      }}>

        <button
          onClick={() =>
            setScreen('home')
          }
          style={{
            background:'#0984e3',
            color:'white',
            padding:'10px',
            border:'none',
            borderRadius:'10px'
          }}
        >
          Back
        </button>

        <br/><br/>

        <h1>Approval Requests</h1>

        <br/><br/>

{
  (JSON.parse(localStorage.getItem('users')) || [])
    .filter(user => user.approved === false)
    .map(user => (

      <div
        key={user.id}
        style={{
          background:'#1e293b',
          padding:'20px',
          borderRadius:'15px',
          marginBottom:'20px'
        }}
      >

        <h3>{user.name}</h3>

<p>{user.email}</p>

<br/>

<button
  onClick={() => {

    const users =
    JSON.parse(
      localStorage.getItem('users')
    ) || [];

    const updatedUsers =
    users.map(u =>

      u.id === user.id
      ? {
          ...u,
          approved:true
        }
      : u

    );

    localStorage.setItem(
      'users',
      JSON.stringify(updatedUsers)
    );

    alert("User Approved");

    window.location.reload();

  }}
>
  Approve
</button>

&nbsp;&nbsp;

<button
  onClick={() => {

    const users =
    JSON.parse(
      localStorage.getItem('users')
    ) || [];

    const updatedUsers =
    users.filter(
      u => u.id !== user.id
    );

    localStorage.setItem(
      'users',
      JSON.stringify(updatedUsers)
    );

    alert("Request Rejected");

    window.location.reload();

  }}
>
  Reject
</button>

      </div>

    ))
}

      </div>
    );
  }

  return <div></div>;
}

export default AdminDashboard;