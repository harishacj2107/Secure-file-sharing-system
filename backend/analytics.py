from database import cursor

def total_users():

    cursor.execute("SELECT COUNT(*) FROM users")

    return cursor.fetchone()[0]

def total_files():

    cursor.execute("SELECT COUNT(*) FROM files")

    return cursor.fetchone()[0]