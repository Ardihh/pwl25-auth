# Express JWT Authentication

## Deskripsi
Proyek ini menunjukkan implementasi autentikasi menggunakan **JWT (JSON Web Token)** dengan Express.js dan MySQL.

## Cara Menjalankan
1. Clone repo: `git clone https://github.com/Ardihh/pwl25-auth.git`
2. Jalankan MySQL dan buat database `auth_demo`
3. Install dependency: `npm install`
4. Jalankan server: `npm start`

## Fitur
- Register user
- Login dengan JWT
- Proteksi route `/profile`
- Refresh token
- Logout

## Pengujian (Postman)
1. Register user  
![alt text](screenshots/register.png)
2. Login user  
![alt text](image.png)
3. Akses route `/profile` dengan header Authorization  
![alt text](screenshots/profile.png)
4. Refresh token  
![alt text](screenshots/refresh-token.png)
5. Logout user 
![alt text](image-1.png) 

