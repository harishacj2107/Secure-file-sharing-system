import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

function Dashboard() {

  const navigate = useNavigate();

  const [screen,setScreen] =
  useState('profile');

  const [adminFiles,setAdminFiles] =
  useState([]);

  const [userFiles,setUserFiles] =
  useState([]);

  const [selectedFile,setSelectedFile] =
  useState(null);

  const currentUser = JSON.parse(
    localStorage.getItem('currentUser')
  );

  useEffect(() => {

    const storedAdminFiles =
    JSON.parse(
      localStorage.getItem('adminFiles')
    ) || [];

    const storedUserFiles =
    JSON.parse(
      localStorage.getItem('userFiles')
    ) || [];

    setAdminFiles(storedAdminFiles);

    setUserFiles(storedUserFiles);

  }, []);

  // LOGOUT

  const logout = () => {

    localStorage.removeItem('role');

    localStorage.removeItem(
      'currentUser'
    );

    navigate('/');
  };

  // USER FILE UPLOAD

  const uploadUserFile = () => {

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

        userEmail:
        currentUser?.email,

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
        )
      };

      const updatedFiles = [
        ...userFiles,
        fileData
      ];

      setUserFiles(updatedFiles);

      localStorage.setItem(
        'userFiles',
        JSON.stringify(updatedFiles)
      );

      alert("File Uploaded");

      setSelectedFile(null);

    };

  };

  // DELETE USER FILE

  const deleteUserFile = (index) => {

    const filteredFiles =
    userFiles.filter(
      (_,i) => i !== index
    );

    setUserFiles(filteredFiles);

    localStorage.setItem(
      'userFiles',
      JSON.stringify(filteredFiles)
    );

    alert("File Deleted");
  };

  // PROFILE PAGE

  if(screen === 'profile'){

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

          <h1>User Dashboard</h1>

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

        {/* USER PROFILE */}

        <div style={{
          background:'#1e293b',
          padding:'20px',
          borderRadius:'15px'
        }}>

          <h2>User Profile</h2>

          <br/>

          <p>
            <strong>Name:</strong>
            {currentUser?.name}
          </p>

          <br/>

          <p>
            <strong>Email:</strong>
            {currentUser?.email}
          </p>

        </div>

        <br/><br/>

        {/* BUTTONS */}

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
            Admin Uploads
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
            Your Uploads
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
            setScreen('profile')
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

        {
          adminFiles.map((file,index) => (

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
                Date:
                {file.uploadDate}
              </p>

              <p>
                Time:
                {file.uploadTime}
              </p>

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
                onClick={() => {

                  // EXPIRY CHECK

                  if(
                    file.expiryDate &&
                    file.expiryTime
                  ){

                    const now =
                    new Date();

                    const expiry =
                    new Date(
                      file.expiryDate +
                      "T" +
                      file.expiryTime
                    );

                    if(now > expiry){

                      alert(
                        "Link Expired"
                      );

                      return;
                    }
                  }

                  // PASSWORD CHECK

                  if(file.password){

                    const enteredPassword =
                    prompt(
                      "Enter Password"
                    );

                    if(
                      enteredPassword !==
                      file.password
                    ){

                      alert(
                        "Wrong Password"
                      );

                      return;
                    }
                  }

                  // OPEN FILE

                  const link =
                  document.createElement('a');

                  link.href = file.url;

                  link.target = '_blank';

                  link.download = file.name;

                  document.body.appendChild(link);

                  link.click();

                  document.body.removeChild(link);

                }}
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
        }

      </div>
    );
  }

  // USER UPLOADS

  if(screen === 'userUploads'){

    return (

      <div style={{
        minHeight:'100vh',
        background:'#0f172a',
        color:'white',
        padding:'30px'
      }}>

        <button
          onClick={() =>
            setScreen('profile')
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

        <h1>Your Uploaded Files</h1>

        <br/><br/>

        {/* UPLOAD OPTION */}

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

          <button
            onClick={uploadUserFile}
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

        {
          userFiles
          .filter(
            (file)=>
            file.userEmail ===
            currentUser?.email
          )
          .map((file,index)=>(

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
                Date:
                {file.uploadDate}
              </p>

              <p>
                Time:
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
                  borderRadius:'10px',
                  marginRight:'10px'
                }}
              >
                Access File
              </button>

              <button
                onClick={() =>
                  deleteUserFile(index)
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

  return <div></div>;
}

export default Dashboard;