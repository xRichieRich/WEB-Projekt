<?php

$points = [18, 24, 12, 30, 27, 9, 21, 15, 24];
$passThreshold = 15;
$excellentThreshold = 25;

$studentCount = count($points);

$sum = 0;
$highestScore = 0;
$successfulCount = 0;
$unsuccessfulCount = 0;
$excellentCount = 0;

foreach ($points as $score) {
	$sum += $score;

	if ($score > $highestScore) {
		$highestScore = $score;
	}

	if ($score >= $passThreshold) {
		$successfulCount++;
	} else {
		$unsuccessfulCount++;
	}

	if ($score >= $excellentThreshold) {
		$excellentCount++;
	}
}

$average = $studentCount > 0 ? $sum / $studentCount : 0;

echo "<!DOCTYPE html>\n";
echo "<html lang=\"cs\">\n";
echo "<head>\n";
echo "    <meta charset=\"UTF-8\">\n";
echo "    <title>Vyhodnocení písemného testu</title>\n";
echo "</head>\n";
echo "<body>\n";

echo "<h1>Vyhodnocení písemného testu</h1>\n";

echo "<h2>A – Základní údaje</h2>\n";
echo "<p>Celkový počet žáků: " . $studentCount . "</p>\n";
echo "<p>První výsledek: " . $points[0] . " bodů</p>\n";
echo "<p>Poslední výsledek: " . $points[$studentCount - 1] . " bodů</p>\n";

echo "<h2>B – Seznam výsledků</h2>\n";
echo "<ol>\n";
foreach ($points as $score) {
	echo "    <li>" . $score . " bodů</li>\n";
}
echo "</ol>\n";

echo "<h2>C – Součet a průměr</h2>\n";
echo "<p>Celkový součet bodů: " . $sum . "</p>\n";
echo "<p>Průměrný počet bodů: " . $average . "</p>\n";

echo "<h2>D – Úspěšnost žáků</h2>\n";
echo "<p>Test splnilo (≥ " . $passThreshold . " bodů): " . $successfulCount . " žáků</p>\n";
echo "<p>Test nesplnilo (&lt; " . $passThreshold . " bodů): " . $unsuccessfulCount . " žáků</p>\n";

echo "<h2>E – Výborní a maximum</h2>\n";
echo "<p>Počet výborných žáků (≥ " . $excellentThreshold . " bodů): " . $excellentCount . "</p>\n";
echo "<p>Nejvyšší dosažený počet bodů: " . $highestScore . " bodů</p>\n";

echo "</body>\n";
echo "</html>\n";
?>