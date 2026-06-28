import bcrypt
from database import cursor, connection

def register_user(name,email,password):

    hashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt())

    query = "INSERT INTO users(name,email,password) VALUES(%s,%s,%s)"

    cursor.execute(query,(name,email,hashed.decode()))

    connection.commit()

    print("User Registered")

def login_user(email,password):

    query = "SELECT * FROM users WHERE email=%s"

    cursor.execute(query,(email,))

    user = cursor.fetchone()

    if user:

        stored_password = user[3]

        if bcrypt.checkpw(password.encode(),stored_password.encode()):

            print("Login Successful")

        else:
            print("Wrong Password")

    else:
        print("User Not Found")