from auth import register_user, login_user
from upload_handler import upload_file
from qr_generator import generate_qr
from activity_logs import add_log
from analytics import total_users, total_files

print("Secure File Sharing Started")

register_user(
    "Harisha",
    "harisha@gmail.com",
    "1234"
)

login_user(
    "harisha@gmail.com",
    "1234"
)

upload_file(
    "sample.pdf",
    "sample.pdf"
)

generate_qr(
    "http://localhost/sample.pdf",
    1
)

add_log(
    1,
    "Uploaded sample.pdf"
)

print("Total Users:", total_users())

print("Total Files:", total_files())