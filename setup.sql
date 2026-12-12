-- Run this SQL inside phpMyAdmin on InfinityFree after creating your database

CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    event_date DATE NOT NULL,
    event_type VARCHAR(60) NOT NULL,
    package VARCHAR(40) NOT NULL,
    status ENUM('Pending', 'Approved') NOT NULL DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
