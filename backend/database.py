import pymysql

connection = pymysql.connect(
    host='localhost',
    user='root',
    password='Admin123',
    database='filedb'
)

cursor = connection.cursor()