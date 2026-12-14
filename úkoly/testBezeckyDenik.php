
<!DOCTYPE html>
<html lang="cs">
<head>
    <meta charset="UTF-8">
    <title>Bezecký deník - přehled tréninků</title>
</head>
<body>
<h1>Bezecký deník - přehled tréninků</h1>
<h2>1. Základní údaje</h2>  
</body>
</html>
<?php
$minutes = [25, 50, 19, 65, 40, 20, 75, 35];
echo "<p>Celkový počet tréninků: " . count($minutes) . "</p>";
echo "<p>První trénink: " . $minutes[0] . " minut | Poslední trénink: " . $minutes[count($minutes) - 1] . " minut</p>";
echo "<p><h2>2. Tabulka tréninků:</h2></p>";
echo "<table border='1'>";
echo "<tr><th>Trénink č.</th><th>Čas (min)</th></tr><tr><th>;
for ($i = 0; $i < count($minutes); $i++) {
    echo "<tr><td>" . ($i + 1) . "</td><td>" . $minutes[$i] . "</td></tr>";
}
echo "</table>";

echo "<p><h2>3. Statistika tréninků:</h2></p>";
echo "<ul>";
echo "<li>Průměrný čas tréninku: " . round(array_sum($minutes) / count($minutes), 2) . " minut</li>";
echo "<li>Nejdelší trénink: " . max($minutes) . " minut</li>";
echo "<li>Počet tréninků v intervalu 25-50min: " . count(array_filter($minutes, function ($minute) {
    return $minute >= 25 && $minute <= 50;
})) . "</li>";
echo "<li>Počet tréninků dělitelných 5: " . count(array_filter($minutes, function ($minute) {
    return $minute % 5 === 0;
})) . "</li>";
echo "</ul>";

echo "<p><h2>4. Zpětný výpis tréninků:</h2></p>";
while ($minutes) {
    $minute = array_pop($minutes);
    echo "$minute | ";
}
?>
