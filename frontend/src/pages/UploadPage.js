import { useDropzone } from 'react-dropzone';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function UploadPage() {

  const navigate = useNavigate();

  const [selectedFile,setSelectedFile] = useState(null);

  const [userFiles,setUserFiles] = useState(
    JSON.parse(
      localStorage.getItem('userFiles')
    ) || []
  );

  // Current User

  const currentUser = JSON.parse(
    localStorage.getItem('currentUser')
  );

  // File Select

  const onDrop = (acceptedFiles) => {

    const file = acceptedFiles[0];

    setSelectedFile(file);
  };

  // Upload File

  const handleUpload = () => {

    if(!selectedFile){

      alert("Select File");

      return;
    }

    const currentDate = new Date();

    const fileData = {

      name:selectedFile.name,

      size:Math.round(
        selectedFile.size / 1024
      ),

      url:URL.createObjectURL(selectedFile),

      userName:currentUser?.name,

      userEmail:currentUser?.email,

      uploadDate:
      currentDate.toLocaleDateString(),

      uploadTime:
      currentDate.toLocaleTimeString()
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

    alert("File Uploaded Successfully");

    setSelectedFile(null);

    navigate('/dashboard');
  };

  // Open File

  const openFile = (file) => {

    window.open(file.url);
  };

  const { getRootProps, getInputProps } =
  useDropzone({
    onDrop
  });

  return (

    <div style={{
      padding:'40px',
      background:'#0f172a',
      minHeight:'100vh',
      color:'white'
    }}>

      <button
        onClick={() => navigate('/dashboard')}
        style={{
          background:'#0984e3',
          color:'white',
          padding:'10px',
          border:'none',
          borderRadius:'10px',
          marginBottom:'20px'
        }}
      >
        Back
      </button>

      <h1>User Secure Upload</h1>

      <br/>

      <div
        {...getRootProps()}
        style={{
          border:'3px dashed #00e5ff',
          padding:'60px',
          borderRadius:'20px',
          textAlign:'center',
          background:'#1e293b'
        }}
      >

        <input {...getInputProps()} />

        <h2>Drag & Drop Files</h2>

        <p>
          PDF, DOCX, PNG, JPG supported
        </p>

      </div>

      <br/>

      {
        selectedFile && (

          <div style={{
            background:'#1e293b',
            padding:'20px',
            borderRadius:'15px'
          }}>

            <h3>{selectedFile.name}</h3>

            <p>
              {
                Math.round(
                  selectedFile.size / 1024
                )
              } KB
            </p>

            <br/>

            <button
              onClick={handleUpload}
              style={{
                background:'#00b894',
                color:'white',
                padding:'10px',
                border:'none',
                borderRadius:'10px'
              }}
            >
              Upload File
            </button>

          </div>
        )
      }

      <br/><br/>

      <h2>Your Uploaded Files</h2>

      <br/>

      {
        userFiles
        .filter(
          (file) =>
          file.userEmail === currentUser?.email
        )
        .map((file,index) => (

          <div
            key={index}
            style={{
              background:'#1e293b',
              padding:'15px',
              marginBottom:'15px',
              borderRadius:'10px'
            }}
          >

            <h3>{file.name}</h3>

            <p>{file.size} KB</p>

            <p>Date: {file.uploadDate}</p>

            <p>Time: {file.uploadTime}</p>

            <button
              onClick={() => openFile(file)}
              style={{
                background:'#00b894',
                color:'white',
                padding:'8px',
                border:'none',
                borderRadius:'8px'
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

export default UploadPage;