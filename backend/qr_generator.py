import qrcode

def generate_qr(link,filename):

    qr = qrcode.make(link)

    qr.save(f'qrcodes/{filename}.png')

    print("QR Code Generated")