// React + TypeScript: Nowy projekt z Vite

/* Uruchomienie projektu React + TypeScript z Vite:
Polecenia w terminalu (poza kodem TypeScript):
npm create vite@latest moj-projekt -- --template react-ts
cd moj-projekt
npm install
npm run dev
npm run build
*/

// Komponent główny: wyświetla przykłady z lekcji
export default function Przyklady() {
	return (
		<main>
			<PrzykladPowitanie />
			<PrzykladFunkcja />
		</main>
	);
}

// Przykład 1: Komponent w pliku .tsx
// Typ opisuje propsy komponentu - imie musi być tekstem
type PowitanieProps = {
	imie: string;
};

// Komponent zwraca znacznik h2 z podstawionym imieniem
function Powitanie({ imie }: PowitanieProps) {
	return <h2>Witaj, {imie}!</h2>;
}

// Komponent przykładu używa Powitanie dwukrotnie z różnymi imionami
function PrzykladPowitanie() {
	return (
		<>
			<h2>Przykład 1: Komponent w pliku .tsx</h2>
			{/* Wyświetla tekst: Witaj, Anna! */}
			<Powitanie imie="Anna" />
			{/* Wyświetla tekst: Witaj, Jan! */}
			<Powitanie imie="Jan" />
			<br />
			<br />
		</>
	);
}

// Przykład 2: Funkcja w pliku .ts
// Funkcja przyjmuje dwie liczby i zwraca ich sumę
export function dodaj(pierwszaLiczba: number, drugaLiczba: number): number {
	return pierwszaLiczba + drugaLiczba;
}

// Komponent przykładu używa funkcji dodaj
function PrzykladFunkcja() {
	// Wynik to 7, bo 3 + 4 = 7
	const wynikDodawania: number = dodaj(3, 4);

	return (
		<>
			<h2>Przykład 2: Funkcja w pliku .ts</h2>
			{/* Wyświetla tekst: Wynik: 7 */}
			<p>Wynik: {wynikDodawania}</p>
			<br />
			<br />
		</>
	);
}
