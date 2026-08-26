<?php
// Simple PHP backend for the bestie message form.
// Messages are saved to messages.txt in this folder.
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: index.html");
    exit;
}

$sender = trim($_POST["sender"] ?? "");
$message = trim($_POST["message"] ?? "");

if ($sender === "" || $message === "") {
    http_response_code(400);
    echo "<h2>Please fill in both fields.</h2><p><a href='index.html#message'>Go back</a></p>";
    exit;
}

$sender = mb_substr($sender, 0, 60);
$message = mb_substr($message, 0, 500);

$senderSafe = htmlspecialchars($sender, ENT_QUOTES, "UTF-8");
$messageSafe = htmlspecialchars($message, ENT_QUOTES, "UTF-8");

$entry = "----------------------------------------\n";
$entry .= "Date: " . date("Y-m-d H:i:s") . "\n";
$entry .= "From: " . $sender . "\n";
$entry .= "Message: " . $message . "\n";

$file = __DIR__ . DIRECTORY_SEPARATOR . "messages.txt";
if (file_put_contents($file, $entry, FILE_APPEND | LOCK_EX) === false) {
    http_response_code(500);
    echo "<h2>Oops! The message could not be saved.</h2><p><a href='index.html#message'>Go back</a></p>";
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Message Sent 💗</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main style="min-height:100vh;display:grid;place-items:center;padding:25px;">
    <section class="modal-box" style="visibility:visible;opacity:1;transform:none;">
      <div class="modal-heart">💌</div>
      <h2>Message Received!</h2>
      <p>Thank you, <strong><?php echo $senderSafe; ?></strong>. Your sweet message has been saved successfully.</p>
      <p class="big-line"><?php echo nl2br($messageSafe); ?></p>
      <a class="btn primary" href="index.html">Back to Gulab Jamun 💗</a>
    </section>
  </main>
</body>
</html>
