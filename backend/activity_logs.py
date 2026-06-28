from database import cursor, connection

def add_log(user_id,activity):

    query = "INSERT INTO activity_logs(user_id,activity) VALUES(%s,%s)"

    cursor.execute(query,(user_id,activity))

    connection.commit()

    print("Log Added")