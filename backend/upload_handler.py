import os
import shutil

from encryption import encrypt_file
from qr_generator import generate_qr

UPLOAD_FOLDER = "uploads"

ALLOWED_TYPES = [
    'pdf',
    'doc',
    'docx',
    'png',
    'jpg',
    'jpeg'
]

def upload_file(filepath,filename):

    extension = filename.split('.')[-1].lower()

    if extension not in ALLOWED_TYPES:

        print("File Type Not Allowed")
        return

    destination = os.path.join(UPLOAD_FOLDER,filename)

    shutil.copy(filepath,destination)

    encrypt_file(destination)

    file_link = f"http://localhost/uploads/{filename}"

    generate_qr(file_link,filename)

    print("File Uploaded Successfully")