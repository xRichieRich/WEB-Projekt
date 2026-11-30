<?php

// Úkol A – Oblíbené filmy (Indexy a přidání prvku)
// Vytvořte indexované pole $movies se čtyřmi názvy filmů. Pomocí indexů vypište první a poslední film.
// Následně do pole přidejte pátý film zápisem $movies[] = ... a vypište větu s celkovým počtem filmů
// pomocí funkce count().
$movies = ["The Shawshank Redemption", "The Godfather", "The Dark Knight", "Pulp Fiction"];
echo "První film: " . $movies[0] . "<br>\n";
echo "Poslední film: " . $movies[3] . "<br>\n";

$movies[] = "Forrest Gump";
echo "Celkový počet filmů: " . count($movies) . "<br>\n";

// Úkol B – Výpis do číslovaného HTML seznamu (foreach)
// Navazujte na pole $movies z Úkolu A. Pomocí cyklu foreach projděte všechny uložené filmy a
// vygenerujte z nich platný číslovaný HTML seznam (<ol><li>...</li></ol>). Ověřte ve zdrojovém kódu
// stránky (Ctrl + U), že se značky správně uzavřely.
echo "<ol>\n";
foreach ($movies as $movie) {
	echo "    <li>" . htmlspecialchars($movie, ENT_QUOTES, 'UTF-8') . "</li>\n";
}
echo "</ol>\n";

// Úkol C – Průměr známek (Akumulátor v foreach)
// Vytvořte pole známek $grades = [1, 2, 1, 3, 2, 1, 4];. Pomocí cyklu foreach a proměnné $sum = 0
// spočítejte součet všech známek. Poté vypočítejte aritmetický průměr (součet dělený počtem známek) a
// vypište jej zaokrouhlený na 2 desetinná místa pomocí funkce round($average, 2). Správný výsledek je 2.
$grades = [1, 2, 1, 3, 2, 1, 4];
$sum = 0;
foreach ($grades as $grade) {
	$sum += $grade;
}
$average = $sum / count($grades);
echo "Průměr známek: " . round($average, 2) . "<br>\n";

// Úkol D – Filtrování teplých dnů (foreach + podmínka if)
// Vytvořte pole naměřených denních teplot $temperatures = [18, 22, 25, 19, 27, 24, 16];. Pomocí cyklu
// foreach a podmínky if vypište pouze teploty, které jsou alespoň 23 °C, a zároveň spočítejte, kolik
// takových dnů v týdnu bylo (správný počet je 3).
$temperatures = [18, 22, 25, 19, 27, 24, 16];
$warmDays = 0;
echo "Teploty alespoň 23 °C: ";
foreach ($temperatures as $temperature) {
	if ($temperature >= 23) {
		echo $temperature . " °C ";
		$warmDays++;
	}
}
echo "<br>Počet teplých dnů: " . $warmDays . "<br>\n";

?>