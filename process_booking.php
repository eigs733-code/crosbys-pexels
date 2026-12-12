<?php
require_once 'config.php';

$errors = [];
$success = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name       = trim($_POST['name'] ?? '');
    $email      = trim($_POST['email'] ?? '');
    $phone      = trim($_POST['phone'] ?? '');
    $event_date = trim($_POST['event_date'] ?? '');
    $event_type = trim($_POST['event_type'] ?? '');
    $package    = trim($_POST['package'] ?? '');

    if (strlen($name) < 2) {
        $errors[] = 'Full name must be at least 2 characters.';
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Please provide a valid email address.';
    }
    if (!preg_match('/^[0-9+\-\s()]{7,15}$/', $phone)) {
        $errors[] = 'Please provide a valid phone number.';
    }
    if (empty($event_date)) {
        $errors[] = 'Please select an event date.';
    }
    $allowed_types = ['Wedding', 'Birthday', 'Portrait', 'Graduation', 'Corporate'];
    if (!in_array($event_type, $allowed_types, true)) {
        $errors[] = 'Invalid event type selected.';
    }
    $allowed_packages = ['Basic', 'Standard', 'Premium'];
    if (!in_array($package, $allowed_packages, true)) {
        $errors[] = 'Invalid package selected.';
    }

    if (empty($errors)) {
        $conn = get_db_connection();
        $stmt = $conn->prepare(
            'INSERT INTO bookings (name, email, phone, event_date, event_type, package) VALUES (?, ?, ?, ?, ?, ?)'
        );
        if ($stmt) {
            $stmt->bind_param('ssssss', $name, $email, $phone, $event_date, $event_type, $package);
            if ($stmt->execute()) {
                $success = true;
            } else {
                $errors[] = 'Failed to save booking. Please try again.';
            }
            $stmt->close();
        } else {
            $errors[] = 'Database error: could not prepare statement.';
        }
        $conn->close();
    }
} else {
    header('Location: book.html');
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Booking Status | Crosby's Pexels</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="site-header">
    <div class="container nav-wrap">
      <a href="index.html" class="brand">Crosby's <span>Pexels</span></a>
      <ul class="nav-links">
        <li><a href="index.html">Home</a></li>
        <li><a href="book.html">Book Now</a></li>
      </ul>
    </div>
  </header>

  <main class="section">
    <div class="container" style="max-width: 620px;">
      <?php if ($success): ?>
        <div class="alert alert-success">
          <h2>Booking Inquiry Received!</h2>
          <p>Thank you, <strong><?= htmlspecialchars($name) ?></strong>. We have received your <strong><?= htmlspecialchars($package) ?></strong> inquiry for <strong><?= htmlspecialchars($event_type) ?></strong> on <strong><?= htmlspecialchars($event_date) ?></strong>.</p>
        </div>
        <a href="index.html" class="btn btn-primary">Back to Home</a>
        <a href="book.html" class="btn btn-outline">Submit Another</a>
      <?php else: ?>
        <div class="alert alert-error">
          <h2>Submission Error</h2>
          <ul>
            <?php foreach ($errors as $err): ?>
              <li><?= htmlspecialchars($err) ?></li>
            <?php endforeach; ?>
          </ul>
        </div>
        <a href="book.html" class="btn btn-primary">Go Back &amp; Fix</a>
      <?php endif; ?>
    </div>
  </main>
</body>
</html>
