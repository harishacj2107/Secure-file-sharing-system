from cryptography.fernet import Fernet

key = Fernet.generate_key()
cipher = Fernet(key)

def encrypt_file(file_path):
    with open(file_path, "rb") as file:
        data = file.read()

    encrypted_data = cipher.encrypt(data)

    encrypted_file = file_path + ".enc"

    with open(encrypted_file, "wb") as file:
        file.write(encrypted_data)

    return encrypted_file