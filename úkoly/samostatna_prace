<?php

$points = [18, 24, 12, 30, 27, 9, 21, 15];
$maximumPossible = 30;
$passThreshold = 15;
$excellentThreshold = 27;

$studentCount = count($points);

$sum = 0;
$highestScore = 0;
$successfulCount = 0;
$excellentCount = 0;

foreach ($points as $score) {
	$sum += $score;

	if ($score > $highestScore) {
		$highestScore = $score;
	}

	if ($score >= $passThreshold) {
		$successfulCount++;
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
echo "    <title>Výsledky písemného testu</title>\n";
echo "</head>\n";
echo "<body>\n";

// Část A – Základní údaje
echo "<h2>Část A – Základní údaje</h2>\n";
echo "<p>Počet žáků: " . $studentCount . "</p>\n";
echo "<p>Maximum testu: " . $maximumPossible . " bodů</p>\n";
echo "<p>Hranice úspěšnosti: " . $passThreshold . " bodů</p>\n";

// Část B – Seznam výsledků
echo "<h2>Část B – Seznam výsledků</h2>\n";
echo "<ol>\n";
foreach ($points as $index => $score) {
	echo "    <li>Žák " . ($index + 1) . ": " . $score . " bodů</li>\n";
}
echo "</ol>\n";

// Část C – Součet a průměr
echo "<h2>Část C – Součet a průměr</h2>\n";
echo "<p>Součet bodů: " . $sum . "</p>\n";
echo "<p>Průměr: " . number_format($average, 2, ',', ' ') . " bodů</p>\n";

// Část D – Úspěšnost žáků
echo "<h2>Část D – Úspěšnost žáků</h2>\n";
echo "<p>Úspěšní žáci: " . $successfulCount . " z " . $studentCount . "</p>\n";

// Část E – Výborní a maximum
echo "<h2>Část E – Výborní a maximum</h2>\n";
echo "<p>Výborní žáci (alespoň " . $excellentThreshold . " bodů): " . $excellentCount . "</p>\n";
echo "<p>Nejvyšší dosažený počet bodů: " . $highestScore . "</p>\n";

echo "</body>\n";
echo "</html>\n";
?>