<?php

/**
 * Configuration File - 8 Legged Wonders
 * Database and environment setup
 */

// Database Configuration
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASSWORD', '');
define('DB_NAME', 'tarantula_ecommerce');

// API Configuration
define('API_URL', 'http://localhost:8000/php/api.php');
define('SITE_URL', 'http://localhost:8000/');

// Other Settings
define('ENVIRONMENT', 'development'); // 'production' or 'development'
define('DEBUG_MODE', true);

// Header configuration
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json');

// Error reporting
if (ENVIRONMENT === 'development' && DEBUG_MODE) {
    error_reporting(E_ALL);
    ini_set('display_errors', 1);
} else {
    error_reporting(E_ALL);
    ini_set('display_errors', 0);
}

// Database Connection (when needed)
function getDBConnection()
{
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASSWORD, DB_NAME);

    if ($conn->connect_error) {
        http_response_code(500);
        echo json_encode(['error' => 'Database connection failed']);
        die();
    }

    $conn->set_charset("utf8");
    return $conn;
}

// CORS Headers
function sendCORSHeaders()
{
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');

    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(200);
        exit();
    }
}

// Security: Sanitize input
function sanitizeInput($data)
{
    if (is_array($data)) {
        return array_map('sanitizeInput', $data);
    }
    return htmlspecialchars(stripslashes(trim($data)), ENT_QUOTES, 'UTF-8');
}

// Response helper functions
function sendSuccess($data = null, $message = 'Success')
{
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => $message,
        'data' => $data
    ]);
}

function sendError($error = 'An error occurred', $code = 400)
{
    http_response_code($code);
    echo json_encode([
        'success' => false,
        'error' => $error
    ]);
}

// Log errors
function logError($message)
{
    $log_file = __DIR__ . '/../logs/error.log';
    $timestamp = date('Y-m-d H:i:s');
    $log_message = "[$timestamp] $message\n";
    file_put_contents($log_file, $log_message, FILE_APPEND);
}
