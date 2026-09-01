<?php

/**
 * Advanced Search & Filter API
 * Handles search, filtering, sorting, and product retrieval
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

class SearchFilterAPI
{
    private $products = [];

    public function __construct()
    {
        $this->initializeProducts();
    }

    /**
     * Initialize sample products (in production, fetch from database)
     */
    private function initializeProducts()
    {
        $this->products = [
            [
                'id' => 1,
                'name' => 'Pink Brazilian',
                'scientific' => 'Acanthoscurria geniculata',
                'difficulty' => 'intermediate',
                'size' => 'large',
                'price' => 89.99,
                'temperament' => 'defensive',
                'origin' => 'south-america',
                'gender' => 'female',
                'availability' => 'in-stock',
                'special' => 'web-spinner',
                'description' => 'Beautiful and hardy, great for experienced keepers'
            ],
            [
                'id' => 2,
                'name' => 'Chile Rose Hair',
                'scientific' => 'Grammostola rosea',
                'difficulty' => 'beginner',
                'size' => 'medium',
                'price' => 49.99,
                'temperament' => 'docile',
                'origin' => 'south-america',
                'gender' => 'female',
                'availability' => 'in-stock',
                'special' => 'burrower',
                'description' => 'One of the most popular beginner-friendly species'
            ],
            [
                'id' => 3,
                'name' => 'Singapore Blue',
                'scientific' => 'Lampropelma violaceopes',
                'difficulty' => 'advanced',
                'size' => 'medium',
                'price' => 129.99,
                'temperament' => 'aggressive',
                'origin' => 'asia',
                'gender' => 'female',
                'availability' => 'in-stock',
                'special' => 'color-changing',
                'description' => 'Stunning blue coloration, fast and defensive'
            ]
        ];

        // Generate additional mock products
        for ($i = 4; $i <= 75; $i++) {
            $difficulties = ['beginner', 'intermediate', 'advanced'];
            $sizes = ['small', 'medium', 'large', 'xlarge'];
            $temperaments = ['docile', 'defensive', 'aggressive'];
            $origins = ['south-america', 'africa', 'asia', 'australia'];
            $genders = ['female', 'male', 'unsexed'];
            $specials = ['color-changing', 'web-spinner', 'burrower', 'arboreal'];

            $this->products[] = [
                'id' => $i,
                'name' => "Species " . $i,
                'scientific' => "Genus species_" . $i,
                'difficulty' => $difficulties[array_rand($difficulties)],
                'size' => $sizes[array_rand($sizes)],
                'price' => rand(30, 300),
                'temperament' => $temperaments[array_rand($temperaments)],
                'origin' => $origins[array_rand($origins)],
                'gender' => $genders[array_rand($genders)],
                'availability' => rand(0, 5) === 0 ? 'pre-order' : 'in-stock',
                'special' => $specials[array_rand($specials)],
                'description' => 'Beautiful tarantula species with unique characteristics'
            ];
        }
    }

    /**
     * Search products by query
     */
    public function search($query = '')
    {
        if (empty($query)) {
            return $this->products;
        }

        $query = strtolower($query);
        return array_filter($this->products, function ($product) use ($query) {
            return strpos(strtolower($product['name']), $query) !== false ||
                strpos(strtolower($product['scientific']), $query) !== false;
        });
    }

    /**
     * Filter products based on criteria
     */
    public function filter($filters = [])
    {
        $filtered = $this->products;

        // Filter by difficulty
        if (isset($filters['difficulty']) && !empty($filters['difficulty'])) {
            $difficulties = is_array($filters['difficulty']) ? $filters['difficulty'] : [$filters['difficulty']];
            $filtered = array_filter($filtered, function ($product) use ($difficulties) {
                return in_array($product['difficulty'], $difficulties);
            });
        }

        // Filter by size
        if (isset($filters['size']) && !empty($filters['size'])) {
            $sizes = is_array($filters['size']) ? $filters['size'] : [$filters['size']];
            $filtered = array_filter($filtered, function ($product) use ($sizes) {
                return in_array($product['size'], $sizes);
            });
        }

        // Filter by temperament
        if (isset($filters['temperament']) && !empty($filters['temperament'])) {
            $temperaments = is_array($filters['temperament']) ? $filters['temperament'] : [$filters['temperament']];
            $filtered = array_filter($filtered, function ($product) use ($temperaments) {
                return in_array($product['temperament'], $temperaments);
            });
        }

        // Filter by origin
        if (isset($filters['origin']) && !empty($filters['origin'])) {
            $origins = is_array($filters['origin']) ? $filters['origin'] : [$filters['origin']];
            $filtered = array_filter($filtered, function ($product) use ($origins) {
                return in_array($product['origin'], $origins);
            });
        }

        // Filter by gender
        if (isset($filters['gender']) && !empty($filters['gender'])) {
            $genders = is_array($filters['gender']) ? $filters['gender'] : [$filters['gender']];
            $filtered = array_filter($filtered, function ($product) use ($genders) {
                return in_array($product['gender'], $genders);
            });
        }

        // Filter by availability
        if (isset($filters['availability']) && !empty($filters['availability'])) {
            $availabilities = is_array($filters['availability']) ? $filters['availability'] : [$filters['availability']];
            $filtered = array_filter($filtered, function ($product) use ($availabilities) {
                return in_array($product['availability'], $availabilities);
            });
        }

        // Filter by special features
        if (isset($filters['special']) && !empty($filters['special'])) {
            $specials = is_array($filters['special']) ? $filters['special'] : [$filters['special']];
            $filtered = array_filter($filtered, function ($product) use ($specials) {
                return in_array($product['special'], $specials);
            });
        }

        // Filter by price range
        if (isset($filters['min_price'])) {
            $minPrice = (float) $filters['min_price'];
            $filtered = array_filter($filtered, function ($product) use ($minPrice) {
                return $product['price'] >= $minPrice;
            });
        }

        if (isset($filters['max_price'])) {
            $maxPrice = (float) $filters['max_price'];
            $filtered = array_filter($filtered, function ($product) use ($maxPrice) {
                return $product['price'] <= $maxPrice;
            });
        }

        return $filtered;
    }

    /**
     * Sort products
     */
    public function sort(&$products, $sortBy = 'featured')
    {
        switch ($sortBy) {
            case 'price-low':
                usort($products, function ($a, $b) {
                    return $a['price'] - $b['price'];
                });
                break;
            case 'price-high':
                usort($products, function ($a, $b) {
                    return $b['price'] - $a['price'];
                });
                break;
            case 'name':
                usort($products, function ($a, $b) {
                    return strcmp($a['name'], $b['name']);
                });
                break;
            case 'newest':
                usort($products, function ($a, $b) {
                    return $b['id'] - $a['id'];
                });
                break;
            case 'popular':
                shuffle($products);
                break;
            case 'featured':
            default:
                usort($products, function ($a, $b) {
                    return $a['id'] - $b['id'];
                });
        }

        return $products;
    }

    /**
     * Paginate results
     */
    public function paginate(&$products, $page = 1, $perPage = 12)
    {
        $total = count($products);
        $totalPages = ceil($total / $perPage);
        $page = max(1, min($page, $totalPages));

        $start = ($page - 1) * $perPage;
        $items = array_slice($products, $start, $perPage);

        return [
            'items' => $items,
            'page' => $page,
            'per_page' => $perPage,
            'total' => $total,
            'total_pages' => $totalPages
        ];
    }

    /**
     * Get single product by ID
     */
    public function getProduct($id)
    {
        foreach ($this->products as $product) {
            if ($product['id'] === (int) $id) {
                return $product;
            }
        }
        return null;
    }

    /**
     * Get product categories/statistics
     */
    public function getStats()
    {
        $stats = [
            'total_products' => count($this->products),
            'difficulties' => [],
            'sizes' => [],
            'temperaments' => [],
            'origins' => [],
            'price_range' => ['min' => PHP_INT_MAX, 'max' => 0]
        ];

        foreach ($this->products as $product) {
            // Count difficulties
            if (!isset($stats['difficulties'][$product['difficulty']])) {
                $stats['difficulties'][$product['difficulty']] = 0;
            }
            $stats['difficulties'][$product['difficulty']]++;

            // Count sizes
            if (!isset($stats['sizes'][$product['size']])) {
                $stats['sizes'][$product['size']] = 0;
            }
            $stats['sizes'][$product['size']]++;

            // Count temperaments
            if (!isset($stats['temperaments'][$product['temperament']])) {
                $stats['temperaments'][$product['temperament']] = 0;
            }
            $stats['temperaments'][$product['temperament']]++;

            // Count origins
            if (!isset($stats['origins'][$product['origin']])) {
                $stats['origins'][$product['origin']] = 0;
            }
            $stats['origins'][$product['origin']]++;

            // Track price range
            if ($product['price'] < $stats['price_range']['min']) {
                $stats['price_range']['min'] = $product['price'];
            }
            if ($product['price'] > $stats['price_range']['max']) {
                $stats['price_range']['max'] = $product['price'];
            }
        }

        return $stats;
    }
}

// Handle API requests
$api = new SearchFilterAPI();
$action = isset($_GET['action']) ? $_GET['action'] : 'search';

try {
    switch ($action) {
        case 'search':
            $query = isset($_GET['q']) ? sanitize($_GET['q']) : '';
            $results = $api->search($query);

            // Apply filters if provided
            if (isset($_GET['filters'])) {
                $filters = json_decode($_GET['filters'], true);
                $results = $api->filter($results + $filters);
            }

            // Apply sorting
            $sortBy = isset($_GET['sort']) ? sanitize($_GET['sort']) : 'featured';
            $results = $api->sort($results, $sortBy);

            // Paginate
            $page = isset($_GET['page']) ? (int) $_GET['page'] : 1;
            $perPage = isset($_GET['per_page']) ? (int) $_GET['per_page'] : 12;
            $paginated = $api->paginate($results, $page, $perPage);

            http_response_code(200);
            echo json_encode([
                'success' => true,
                'data' => $paginated,
                'message' => 'Search completed successfully'
            ]);
            break;

        case 'filter':
            $filters = isset($_POST['filters']) ? json_decode($_POST['filters'], true) : [];
            $results = $api->filter($filters);

            $sortBy = isset($_POST['sort']) ? sanitize($_POST['sort']) : 'featured';
            $results = $api->sort($results, $sortBy);

            $page = isset($_POST['page']) ? (int) $_POST['page'] : 1;
            $paginated = $api->paginate($results, $page);

            http_response_code(200);
            echo json_encode([
                'success' => true,
                'data' => $paginated,
                'message' => 'Filter applied successfully'
            ]);
            break;

        case 'get_product':
            $id = isset($_GET['id']) ? (int) $_GET['id'] : 0;
            $product = $api->getProduct($id);

            if ($product) {
                http_response_code(200);
                echo json_encode([
                    'success' => true,
                    'data' => $product
                ]);
            } else {
                http_response_code(404);
                echo json_encode([
                    'success' => false,
                    'message' => 'Product not found'
                ]);
            }
            break;

        case 'stats':
            $stats = $api->getStats();
            http_response_code(200);
            echo json_encode([
                'success' => true,
                'data' => $stats
            ]);
            break;

        case 'autocomplete':
            $query = isset($_GET['q']) ? sanitize($_GET['q']) : '';
            $results = $api->search($query);

            // Return top 6 results with just name and scientific name
            $suggestions = array_slice($results, 0, 6);
            $formatted = array_map(function ($product) {
                return [
                    'id' => $product['id'],
                    'name' => $product['name'],
                    'scientific' => $product['scientific']
                ];
            }, $suggestions);

            http_response_code(200);
            echo json_encode([
                'success' => true,
                'data' => $formatted
            ]);
            break;

        default:
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Invalid action'
            ]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ]);
}

/**
 * Sanitize input string
 */
function sanitize($input)
{
    return htmlspecialchars(trim($input), ENT_QUOTES, 'UTF-8');
}
