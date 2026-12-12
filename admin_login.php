<?php
session_start();
require_once 'config.php';

if (!empty($_SESSION['admin_logged_in'])) {
    header('Location: admin.php');
    exit;
}

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');
    $password = $_POST['password'] ?? '';

    if ($username === ADMIN_USER && $password === ADMIN_PASS) {
        $_SESSION['admin_logged_in'] = true;
        header('Location: admin.php');
        exit;
    } else {
        $error = 'Invalid username or password.';
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Admin Login | Crosby's Pexels</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="site-header">
    <div class="container nav-wrap">
      <a href="index.html" class="brand">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#b87333" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
          <circle cx="12" cy="13" r="4"/>
        </svg>
        Crosby's <span>Pexels</span>
      </a>
      <ul class="nav-links" style="display:flex; position:static; flex-direction:row; border:none; box-shadow:none; padding:0;">
        <li><a href="index.html">Home</a></li>
        <li><a href="book.html" class="nav-cta">Book Now</a></li>
      </ul>
    </div>
  </header>

  <main class="section section-soft" style="flex:1;">
    <div class="container">
      <div class="section-header" style="margin-bottom: 2rem;">
        <span class="eyebrow">Studio Staff Only</span>
        <h1 class="section-title">Admin Portal Login</h1>
        <p class="section-subtitle">Sign in to manage Crosby's Pexels inquiries.</p>
      </div>

      <div class="form-card" style="max-width: 420px;">
        <?php if ($error): ?>
          <div class="alert alert-error"><?= htmlspecialchars($error) ?></div>
        <?php endif; ?>
        <form method="POST" action="admin_login.php">
          <div class="form-group">
            <label for="username">Username</label>
            <input type="text" id="username" name="username" required />
          </div>
          <div class="form-group">
            <label for="password">Password</label>
            <input type="password" id="password" name="password" required />
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;">Log In</button>
        </form>
      </div>
    </div>
  </main>
</body>
</html>
