<?php
// Get current page name
$page = basename($_SERVER['PHP_SELF']);
$time = date("d-m-Y H:i:s");

// Store data in cookie (valid for 1 day)
setcookie("lastPage", $page, time() + 86400, "/");
setcookie("visitTime", $time, time() + 86400, "/");
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>User Activity Tracker</title>
    <link rel="stylesheet" href="styles.css">
    <script src="script.js" defer></script>
</head>
<body>

<h2>User Activity Tracker</h2>

<p id="activity"></p>

</body>
</html>
