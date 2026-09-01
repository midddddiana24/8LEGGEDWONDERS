<?php

/**
 * API Endpoints - 8 Legged Wonders
 * Main API file for all backend operations
 */

require_once 'config.php';

// Send CORS headers
sendCORSHeaders();

// Get action parameter
$action = isset($_GET['action']) ? sanitizeInput($_GET['action']) : '';
$method = $_SERVER['REQUEST_METHOD'];

// Route to appropriate handler
switch ($action) {
    // E-commerce endpoints
    case 'get_tarantulas':
        getTarantulas();
        break;

    case 'get_tarantula':
        getTarantula();
        break;

    case 'add_to_cart':
        addToCart();
        break;

    case 'get_cart':
        getCart();
        break;

    case 'checkout':
        checkout();
        break;

    // Chatbot endpoint
    case 'chat':
        handleChatMessage();
        break;

    // Contact form
    case 'contact':
        sendContactMessage();
        break;

    // Search
    case 'search':
        searchTarantulas();
        break;

    // Default error
    default:
        sendError('Invalid action: ' . $action, 400);
        break;
}

// ============ E-COMMERCE FUNCTIONS ============

function getTarantulas()
{
    // Mock data - Replace with database query
    $tarantulas = [
        [
            'id' => 1,
            'name' => 'Singapore Blue',
            'species' => 'Omothymus violipes',
            'dls' => '5.5',
            'gender' => 'Female',
            'price' => 89.99,
            'image' => 'assets/images/tarantula-1.jpg',
            'description' => 'Stunning blue coloration with exceptional temperament.',
            'badge' => 'Featured'
        ],
        [
            'id' => 2,
            'name' => 'Brazilian Wandering',
            'species' => 'Phoneutria nigriventer',
            'dls' => '5.0',
            'gender' => 'Male',
            'price' => 79.99,
            'image' => 'assets/images/tarantula-2.jpg',
            'description' => 'Fast and aggressive. For experienced keepers only.',
            'badge' => 'Hot'
        ],
        [
            'id' => 3,
            'name' => 'Gooty Sapphire',
            'species' => 'Lampropelma violaceopes',
            'dls' => '5.2',
            'gender' => 'Female',
            'price' => 129.99,
            'image' => 'assets/images/tarantula-3.jpg',
            'description' => 'Rare sapphire blue beauty from India.',
            'badge' => 'New'
        ]
    ];

    sendSuccess($tarantulas, 'Tarantulas retrieved successfully');
}

function getTarantula()
{
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;

    if (!$id) {
        sendError('Tarantula ID is required', 400);
        return;
    }

    // Mock single tarantula
    $tarantula = [
        'id' => $id,
        'name' => 'Singapore Blue',
        'species' => 'Omothymus violipes',
        'dls' => '5.5',
        'gender' => 'Female',
        'price' => 89.99,
        'image' => 'assets/images/tarantula-1.jpg',
        'description' => 'Stunning blue coloration with exceptional temperament.',
        'full_description' => 'The Singapore Blue Tarantula is one of the most beautiful and sought-after species...',
        'origin' => 'Singapore',
        'care_level' => 'Intermediate',
        'temperament' => 'Docile',
        'lifespan' => '10-12 years'
    ];

    sendSuccess($tarantula);
}

function addToCart()
{
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        sendError('POST method required', 405);
        return;
    }

    $data = json_decode(file_get_contents('php://input'), true);

    if (!isset($data['id']) || !isset($data['quantity'])) {
        sendError('ID and quantity are required', 400);
        return;
    }

    // Add to cart logic here
    sendSuccess(['cart_id' => uniqid()], 'Item added to cart');
}

function getCart()
{
    // Get cart items
    $cart_items = [
        [
            'id' => 1,
            'name' => 'Singapore Blue',
            'price' => 89.99,
            'quantity' => 1,
            'subtotal' => 89.99
        ]
    ];

    $total = array_reduce($cart_items, function ($carry, $item) {
        return $carry + $item['subtotal'];
    }, 0);

    sendSuccess([
        'items' => $cart_items,
        'subtotal' => $total,
        'shipping' => 15.00,
        'tax' => ($total + 15) * 0.1,
        'total' => $total + 15 + (($total + 15) * 0.1)
    ]);
}

function checkout()
{
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        sendError('POST method required', 405);
        return;
    }

    $data = json_decode(file_get_contents('php://input'), true);

    // Validate checkout data
    $required_fields = ['email', 'address', 'payment_method'];
    foreach ($required_fields as $field) {
        if (!isset($data[$field])) {
            sendError("$field is required", 400);
            return;
        }
    }

    // Process payment and order
    $order_id = 'ORD-' . date('YmdHis') . '-' . rand(1000, 9999);

    sendSuccess([
        'order_id' => $order_id,
        'status' => 'Processing',
        'estimated_delivery' => date('Y-m-d', strtotime('+2 days'))
    ], 'Order placed successfully');
}

// ============ CHATBOT FUNCTION ============

function handleChatMessage()
{
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        sendError('POST method required', 405);
        return;
    }

    $data = json_decode(file_get_contents('php://input'), true);
    $message = isset($data['message']) ? sanitizeInput($data['message']) : '';

    if (!$message) {
        sendError('Message is required', 400);
        return;
    }

    // Simple chatbot response logic
    $response = generateChatbotResponse($message);

    sendSuccess(['response' => $response]);
}

function generateChatbotResponse($message)
{
    $lower_message = strtolower($message);

    // Simple keyword matching
    if (strpos($lower_message, 'care') !== false || strpos($lower_message, 'feeding') !== false) {
        return "Great question! Tarantula care depends on the species, but generally they need proper enclosure size, temperature control, regular feeding, and fresh water.";
    } elseif (strpos($lower_message, 'legal') !== false || strpos($lower_message, 'permit') !== false) {
        return "Most tarantulas are legal to own, but some species are CITES-protected. We provide all necessary documentation with every purchase!";
    } elseif (strpos($lower_message, 'price') !== false || strpos($lower_message, 'cost') !== false) {
        return "Our prices range from PHP 49 for beginner species to PHP 299+ for rare specimens. Check our Featured Tarantulas for current pricing!";
    } elseif (strpos($lower_message, 'shipping') !== false || strpos($lower_message, 'delivery') !== false) {
        return "We offer fast, temperature-controlled shipping with 24-48 hour delivery. Free shipping on orders over PHP 150!";
    } else {
        return "That's a great question! I'm still learning about all things tarantula-related. Feel free to ask about care, species, shipping, or pricing. 🕷️";
    }
}

// ============ CONTACT FORM ============

function sendContactMessage()
{
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        sendError('POST method required', 405);
        return;
    }

    $data = json_decode(file_get_contents('php://input'), true);

    $required_fields = ['name', 'email', 'subject', 'message'];
    foreach ($required_fields as $field) {
        if (!isset($data[$field])) {
            sendError("$field is required", 400);
            return;
        }
    }

    // Validate email
    if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
        sendError('Invalid email address', 400);
        return;
    }

    // Send email
    $to = 'contact@8leggedwonders.com';
    $subject = 'Contact Form: ' . sanitizeInput($data['subject']);
    $message = "From: " . sanitizeInput($data['name']) . "\n";
    $message .= "Email: " . sanitizeInput($data['email']) . "\n\n";
    $message .= sanitizeInput($data['message']);

    $headers = "From: " . sanitizeInput($data['email']) . "\r\n";

    // In production, actually send email
    // mail($to, $subject, $message, $headers);

    sendSuccess(['ticket_id' => uniqid('TICKET-')], 'Message sent successfully');
}

// ============ SEARCH ============

function searchTarantulas()
{
    $query = isset($_GET['q']) ? sanitizeInput($_GET['q']) : '';

    if (!$query || strlen($query) < 2) {
        sendError('Search query must be at least 2 characters', 400);
        return;
    }

    // Mock search results
    $results = [
        [
            'id' => 1,
            'name' => 'Singapore Blue',
            'species' => 'Omothymus violipes',
            'price' => 89.99
        ]
    ];

    sendSuccess($results, 'Search results');
}
