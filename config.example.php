<?php
// Copy this file to config.php and fill in your InfinityFree MySQL details.
// Do NOT commit config.php with real passwords to GitHub.

define('DB_HOST', 'sqlXXX.infinityfree.com'); // Replace with your InfinityFree MySQL Hostname
define('DB_USER', 'if0_XXXXXXXX');            // Replace with your InfinityFree MySQL Username
define('DB_PASS', 'YOUR_DB_PASSWORD');        // Replace with your InfinityFree MySQL Password
define('DB_NAME', 'if0_XXXXXXXX_crosby');     // Replace with your InfinityFree Database Name

// Admin Portal Credentials (change these before deploying!)
define('ADMIN_USER', 'admin');
define('ADMIN_PASS', 'crosby2026');

function get_db_connection() {
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    if ($conn->connect_error) {
        die('Database connection failed: ' . $conn->connect_error);
    }
    $conn->set_charset('utf8mb4');
    return $conn;
}
?>
