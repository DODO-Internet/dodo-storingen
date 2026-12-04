<?php 
echo "Current directory: " . getcwd() . PHP_EOL;

$file = __DIR__ . "/data.json";

$data = [
    "status" => "success",
    "message" => "Testing"
];

$result = file_put_contents(
    '../other/'. $file,
    json_encode($data, JSON_PRETTY_PRINT)
);

if ($result === false) {
    echo "ERROR: File could not be created";
} else {
    echo "SUCCESS: " . $file . PHP_EOL;
    echo "File exists: " . (file_exists($file) ? "YES" : "NO");
}
?>