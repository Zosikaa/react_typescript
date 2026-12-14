// React + TypeScript: Konwersja projektu React na TS

// Uruchomienie: npm create vite@latest przyklady -- --template react-ts
// Następnie zastąp src/App.tsx zawartością tego pliku i uruchom: npm run dev

import { useState } from "react";
import type { ChangeEvent, MouseEvent } from "react";

// Typ propsow komponentu Powitanie
type PowitanieProps = {
	imie: string;
};

// Komponent przyjmuje propsy o zadeklarowanym typie
function Powitanie({ imie }: PowitanieProps) {
	// Wynik dla imie = "Ania": <p>Czesc, Ania!</p>
	return <p>Czesc, {imie}!</p>;
}

// Typ propsow z polem opcjonalnym kolor
type PrzyciskProps = {
	// Tekst jest wymagany
	tekst: string;
	// Kolor jest opcjonalny
	kolor?: string;
};

// Domyslna wartosc kolor jest uzyta, gdy propsa nie przekazano
function Przycisk({ tekst, kolor = "niebieski" }: PrzyciskProps) {
	return <button style={{ color: kolor }}>{tekst}</button>;
}

// Typ pojedynczego zadania
type Zadanie = {
	id: number;
	tresc: string;
	wykonane: boolean;
};

// Komponent z licznikiem i komunikatem typowanymi przez useState
function Licznik() {
	// Typ number zostaje wywnioskowany z wartosci poczatkowej 0
	const [aktualnaLiczba, setAktualnaLiczba] = useState(0);

	// Typ jawny: stan moze byc tekstem lub null
	const [komunikatZwiekszenia, setKomunikatZwiekszenia] = useState<string | null>(null);

	// Zwiekszenie licznika i ustawienie komunikatu
	const zwiekszLicznik = () => {
		setAktualnaLiczba(aktualnaLiczba + 1);
		setKomunikatZwiekszenia("Licznik zwiekszony");
	};

	return (
		<div>
			{/* Wynik poczatkowy: "Wynik: 0" */}
			<p>Wynik: {aktualnaLiczba}</p>
			{komunikatZwiekszenia !== null && <p>{komunikatZwiekszenia}</p>}
			<button onClick={zwiekszLicznik}>Zwieksz</button>
		</div>
	);
}

// Komponent z obsluga zdarzen klikniecia i zmiany pola
function Formularz() {
	// Obsluga klikniecia przycisku
	const obsluzKlikniecie = (zdarzenieKlikniecia: MouseEvent<HTMLButtonElement>) => {
		// Wypisanie nazwy elementu, ktory wywolal zdarzenie
		console.log(zdarzenieKlikniecia.currentTarget.tagName); // Wynik: BUTTON
	};

	// Obsluga zmiany wartosci pola tekstowego
	const obsluzZmianePola = (zdarzenieZmiany: ChangeEvent<HTMLInputElement>) => {
		// Wartosc pola jest typu string
		console.log(zdarzenieZmiany.target.value);
	};

	return (
		<form>
			<input type="text" onChange={obsluzZmianePola} />
			<button type="button" onClick={obsluzKlikniecie}>
				Wyslij
			</button>
		</form>
	);
}

// Komponent z tablica obiektow jako stanem
function ListaZadan() {
	// Stan jest tablica obiektow typu Zadanie
	const [listaZadan, setListaZadan] = useState<Zadanie[]>([
		{ id: 1, tresc: "Nauczyc sie TypeScript", wykonane: false },
	]);

	// Dodanie nowego zadania do tablicy
	const dodajZadanie = () => {
		setListaZadan([
			...listaZadan,
			{ id: listaZadan.length + 1, tresc: "Nowe zadanie", wykonane: false },
		]);
	};

	return (
		<div>
			{/* Wyswietlenie liczby zadan */}
			<p>Liczba zadan: {listaZadan.length}</p>
			<button onClick={dodajZadanie}>Dodaj</button>
		</div>
	);
}

// Przyklad 1: Konwersja prostego komponentu
function PrzykladKonwersjaKomponentu() {
	return (
		<>
			<h2>Konwersja prostego komponentu</h2>
			{/* Wynik: <p>Czesc, Ania!</p> */}
			<Powitanie imie="Ania" />
			<br />
			<br />
		</>
	);
}

// Przyklad 2: Typowanie propsow z opcjonalnymi polami
function PrzykladOpcjonalneProps() {
	return (
		<>
			<h2>Typowanie propsow z opcjonalnymi polami</h2>
			{/* Przycisk bez koloru: kolor = "niebieski" */}
			<Przycisk tekst="Zapisz" />
			{/* Przycisk z kolorem: kolor = "red" */}
			<Przycisk tekst="Usun" kolor="red" />
			<br />
			<br />
		</>
	);
}

// Przyklad 3: Typowanie tablicy stanu
function PrzykladTablicaStanu() {
	return (
		<>
			<h2>Typowanie tablicy stanu</h2>
			{/* Wynik poczatkowy: "Liczba zadan: 1" */}
			<ListaZadan />
			<br />
			<br />
		</>
	);
}

// Przyklad 4: Typowanie stanu useState
function PrzykladUseState() {
	return (
		<>
			<h2>Typowanie stanu useState</h2>
			{/* Wynik poczatkowy: "Wynik: 0" */}
			<Licznik />
			<br />
			<br />
		</>
	);
}

// Przyklad 5: Typowanie zdarzen
function PrzykladZdarzenia() {
	return (
		<>
			<h2>Typowanie zdarzen</h2>
			{/* Klikniecie wypisuje w konsoli: BUTTON */}
			{/* Zmiana pola wypisuje w konsoli wpisany tekst */}
			<Formularz />
			<br />
			<br />
		</>
	);
}

// Glowny komponent wyswietlajacy wszystkie przyklady
export default function Przyklady() {
	return (
		<main>
			<PrzykladKonwersjaKomponentu />
			<PrzykladOpcjonalneProps />
			<PrzykladTablicaStanu />
			<PrzykladUseState />
			<PrzykladZdarzenia />
		</main>
	);
}
