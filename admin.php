<?php
session_start();
if (empty($_SESSION['admin_logged_in'])) {
    header('Location: admin_login.php');
    exit;
}

require_once 'config.php';
$conn = get_db_connection();

// Handle Approve or Decline actions
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action'], $_POST['id'])) {
    $id = (int) $_POST['id'];
    if ($_POST['action'] === 'approve') {
        $stmt = $conn->prepare("UPDATE bookings SET status = 'Approved' WHERE id = ?");
        $stmt->bind_param('i', $id);
        $stmt->execute();
        $stmt->close();
    } elseif ($_POST['action'] === 'decline') {
        $stmt = $conn->prepare('DELETE FROM bookings WHERE id = ?');
        $stmt->bind_param('i', $id);
        $stmt->execute();
        $stmt->close();
    }
    header('Location: admin.php');
    exit;
}

$result = $conn->query('SELECT id, name, email, phone, event_date, event_type, package, status FROM bookings ORDER BY created_at DESC');
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Admin Dashboard | Crosby's Pexels</title>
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
        <li><a href="index.html">Public Site</a></li>
        <li><a href="logout.php" class="nav-cta">Log Out</a></li>
      </ul>
    </div>
  </header>

  <main class="section section-soft" style="flex:1;">
    <div class="container">
      <div class="section-header" style="margin-bottom: 2rem;">
        <span class="eyebrow">Admin Dashboard</span>
        <h1 class="section-title">Booking Inquiries</h1>
        <p class="section-subtitle">Approve bookings with Tick or decline to remove them from the table.</p>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Event Date</th>
              <th>Event Type</th>
              <th>Package</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <?php if ($result && $result->num_rows > 0): ?>
              <?php while ($row = $result->fetch_assoc()): ?>
                <tr>
                  <td><?= htmlspecialchars($row['name']) ?></td>
                  <td><?= htmlspecialchars($row['email']) ?></td>
                  <td><?= htmlspecialchars($row['phone']) ?></td>
                  <td><?= htmlspecialchars($row['event_date']) ?></td>
                  <td><?= htmlspecialchars($row['event_type']) ?></td>
                  <td><?= htmlspecialchars($row['package']) ?></td>
                  <td>
                    <span class="badge <?= $row['status'] === 'Approved' ? 'badge-approved' : 'badge-pending' ?>">
                      <?= htmlspecialchars($row['status']) ?>
                    </span>
                  </td>
                  <td>
                    <?php if ($row['status'] !== 'Approved'): ?>
                      <form method="POST" action="admin.php" style="display:inline;">
                        <input type="hidden" name="id" value="<?= (int) $row['id'] ?>" />
                        <input type="hidden" name="action" value="approve" />
                        <button type="submit" class="btn-sm btn-approve" title="Approve">&#10003; Tick</button>
                      </form>
                    <?php endif; ?>
                    <form method="POST" action="admin.php" style="display:inline;" onsubmit="return confirm('Decline and remove this inquiry?');">
                      <input type="hidden" name="id" value="<?= (int) $row['id'] ?>" />
                      <input type="hidden" name="action" value="decline" />
                      <button type="submit" class="btn-sm btn-decline" title="Decline">&#10005; Decline</button>
                    </form>
                  </td>
                </tr>
              <?php endwhile; ?>
            <?php else: ?>
              <tr>
                <td colspan="8" style="text-align:center; color: var(--muted);">No booking inquiries yet.</td>
              </tr>
            <?php endif; ?>
          </tbody>
        </table>
      </div>
    </div>
  </main>
</body>
</html>
<?php $conn->close(); ?>
