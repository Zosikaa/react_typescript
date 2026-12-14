# React + TypeScript: Konwersja projektu React na TS

## Cele lekcji

Na tej lekcji przeniesiesz istniejący projekt React na TypeScript. Nauczysz się zmieniać rozszerzenia plików, instalować typy dla React, typować propsy komponentów, naprawiać błędy kompilatora, typować stan `useState` oraz zdarzenia. TypeScript wykrywa błędy zanim uruchomisz aplikację, dzięki czemu kod jest bezpieczniejszy i łatwiejszy w utrzymaniu.

## Co będziesz umieć po tej lekcji?

- Zmienić rozszerzenia plików z `.jsx` i `.js` na `.tsx` i `.ts`.
- Zainstalować typy dla React i ReactDOM.
- Typować propsy komponentów funkcyjnych.
- Odczytać i naprawić błędy kompilatora TypeScript.
- Typować stan za pomocą `useState`.
- Typować obsługę zdarzeń, np. kliknięcia i zmiany pola formularza.

---

# Informacje

## Ogólne informacje

Projekt React napisany w JavaScript można stopniowo przenieść na TypeScript. TypeScript dodaje system typów, który opisuje, jakie dane przyjmują i zwracają funkcje oraz komponenty. Kompilator sprawdza zgodność typów już podczas pisania kodu, a edytor VS Code podpowiada nazwy właściwości i pokazuje błędy.

Przykłady:

- TypeScript - nadzbiór JavaScript dodający statyczne typy
- Typ (type) - opis rodzaju wartości, np. `number`, `string`, `boolean`
- Props (properties) - dane przekazywane do komponentu z zewnątrz

## Konwersja rozszerzeń plików

Pliki zawierające JSX zmieniają rozszerzenie z `.js` lub `.jsx` na `.tsx`. Pliki bez JSX, np. funkcje pomocnicze, zmieniają rozszerzenie na `.ts`.

Przykład zmiany nazw:

```text
src/App.jsx        ->  src/App.tsx
src/main.jsx       ->  src/main.tsx
src/utils.js       ->  src/utils.ts
```

Po zmianie rozszerzeń projekt może pokazać błędy. Naprawisz je w kolejnych krokach.

## Instalacja typów dla React

Typy dla React i ReactDOM są dostępne jako pakiety `@types`. Instalujesz je jako zależności deweloperskie.

```bash
# Instalacja typów TypeScript dla React i ReactDOM
npm install --save-dev typescript @types/react @types/react-dom
```

## Typowanie propsów komponentów

Propsy opisujesz za pomocą typu lub interfejsu. Następnie przypisujesz go do parametru komponentu.

```tsx
// Opis propsów komponentu jako typ
type PowitanieProps = {
	imie: string;
	wiek: number;
};

// Komponent przyjmuje propsy o zadeklarowanym typie
function Powitanie({ imie, wiek }: PowitanieProps) {
	// Zwracany JSX wyświetla dane z propsów
	return <p>Witaj, {imie}! Masz {wiek} lat.</p>;
}

export default Powitanie;
```

## Typowanie stanu (useState)

Hook `useState` może wywnioskować typ z wartości początkowej. Gdy stan może przyjąć kilka wartości lub zaczyna się od `null`, typ podajesz jawnie w nawiasach ostrych.

```tsx
import { useState } from "react";

function Licznik() {
	// Typ number zostaje wywnioskowany z wartości początkowej 0
	const [liczba, setLiczba] = useState(0);

	// Typ jawny: stan może być tekstem lub null
	const [komunikat, setKomunikat] = useState<string | null>(null);

	// Wynik początkowy: "Wynik: 0", komunikat nie jest wyświetlany
	return (
		<div>
			<p>Wynik: {liczba}</p>
			{komunikat && <p>{komunikat}</p>}
		</div>
	);
}

export default Licznik;
```

## Typowanie zdarzeń

Zdarzenia Reacta mają typy, np. `MouseEvent` lub `ChangeEvent`. Element HTML podajesz jako typ generyczny.

```tsx
import { ChangeEvent, MouseEvent } from "react";

function Formularz() {
	// Obsługa kliknięcia przycisku
	const klikniecie = (zdarzenie: MouseEvent<HTMLButtonElement>) => {
		// Wypisanie nazwy elementu, który wywołał zdarzenie
		console.log(zdarzenie.currentTarget.tagName); // Wynik: BUTTON
	};

	// Obsługa zmiany wartości pola tekstowego
	const zmiana = (zdarzenie: ChangeEvent<HTMLInputElement>) => {
		// Wartość pola jest typu string
		console.log(zdarzenie.target.value);
	};

	return (
		<form>
			<input type="text" onChange={zmiana} />
			<button type="button" onClick={klikniecie}>Wyślij</button>
		</form>
	);
}

export default Formularz;
```

---

# Przydatne funkcje / składnia / itd

## Typowanie propsów z opcjonalnymi polami

### Opis

Pole oznaczone znakiem `?` jest opcjonalne. Jeśli nie przekażesz go do komponentu, TypeScript nie zgłosi błędu.

### Składnia

```tsx
type NazwaProps = {
	wymagane: typ;
	opcjonalne?: typ;
};
```

### Przykład

```tsx
type PrzyciskProps = {
	// Tekst jest wymagany
	tekst: string;
	// Kolor jest opcjonalny
	kolor?: string;
	// Rozmiar jest opcjonalny
	rozmiar?: string;
};

function Przycisk({ tekst, kolor = "niebieski", rozmiar = "srednie" }: PrzyciskProps) {
	// Domyślne wartości kolor i rozmiar są użyte, gdy propsów nie przekazano
	return <button style={{ color: kolor }} data-rozmiar={rozmiar}>{tekst}</button>;
}

// Użycie z kolorem i bez koloru
// <Przycisk tekst="Zapisz" />                    -> kolor = "niebieski", rozmiar = "srednie"
// <Przycisk tekst="Usuń" kolor="red" />          -> kolor = "red", rozmiar = "srednie"
// <Przycisk tekst="Usuń" rozmiar="duze" />       -> rozmiar = "duze"

export default Przycisk;
```

### Ćwiczenie

Dodaj do komponentu `Przycisk` opcjonalny prop `rozmiar` typu `string`. Domyślnie jego wartość ma wynosić `"srednie"`.

## Typowanie tablicy stanu

### Opis

Stan będący tablicą obiektów wymaga typu opisującego pojedynczy element tablicy.

### Składnia

```tsx
const [elementy, setElementy] = useState<TypElementu[]>([]);
```

### Przykład

```tsx
import { useState } from "react";

// Typ pojedynczego zadania
type Zadanie = {
	id: number;
	tresc: string;
	wykonane: boolean;
};

function ListaZadan() {
	// Stan jest tablicą obiektów typu Zadanie
	const [zadania, setZadania] = useState<Zadanie[]>([
		{ id: 1, tresc: "Nauczyć się TypeScript", wykonane: false },
	]);

	// Dodanie nowego zadania do tablicy
	const dodaj = () => {
		setZadania([
			...zadania,
			{ id: zadania.length + 1, tresc: "Nowe zadanie", wykonane: false },
		]);
	};

	return (
		<div>
			{/* Wyświetlenie liczby zadań */}
			<p>Liczba zadań: {zadania.length}</p>
			<button onClick={dodaj}>Dodaj</button>
		</div>
	);
}

export default ListaZadan;
```

### Ćwiczenie

Dodaj do typu `Zadanie` pole `priorytet` typu `number`. Ustaw jego wartość w nowo dodawanym zadaniu.

---

# Przykłady

## Konwersja prostego komponentu

### Opis

Komponent `Naglowek` pokazuje, jak zmienić plik JavaScript na TypeScript i dodać typy propsów.

### Składnia

```tsx
type NazwaProps = {
	pole: typ;
};

function Nazwa({ pole }: NazwaProps) {
	return <div>{pole}</div>;
}
```

### Przykład

Przed konwersją (plik `Naglowek.jsx`):

```jsx
// Komponent bez typów, propsy nie są opisane
function Naglowek({ tytul }) {
	return <h1>{tytul}</h1>;
}

export default Naglowek;
```

Po konwersji (plik `Naglowek.tsx`):

```tsx
// Typ propsów opisuje, że tytul jest tekstem
type NaglowekProps = {
	tytul: string;
};

function Naglowek({ tytul }: NaglowekProps) {
	// Wynik dla tytul = "Lekcja 9": <h1>Lekcja 9</h1>
	return <h1>{tytul}</h1>;
}

export default Naglowek;
```

### Ćwiczenie

Zamień na TypeScript komponent `Stopka`, który przyjmuje prop `tekst` i wyświetla go w znaczniku `footer`. Dodaj typ propsów.

---

# Zadania

## Zadanie 1: [ŁATWE] Zmiana rozszerzeń

Wymagany jest własny projekt React z pliku `.jsx` (np. utworzony poleceniem `npm create vite@latest`). Zmień rozszerzenia wszystkich plików z komponentami w swoim projekcie na `.tsx`. Pliki bez JSX zmień na `.ts`. Zainstaluj pakiety `@types/react` i `@types/react-dom`. Sprawdź, czy projekt wyświetla błędy w edytorze.

## Zadanie 2: [ŚREDNIE] Typowanie propsów

Napisz komponent `KartaUzytkownika` przyjmujący propsy `imie` (string), `email` (string) oraz opcjonalny `aktywny` (boolean). Wyświetl dane w karcie `div`.

## Zadanie 3: [TRUDNE] Typowanie stanu i zdarzeń

Stwórz komponent z polem tekstowym i listą zapisanych wpisów. Stan listy ma być typowany jako tablica obiektów. Po kliknięciu przycisku dodaj wpisany tekst do listy. Typuj zdarzenia `onChange` oraz `onClick`.

## Zadanie 4: [EXPERT] Pełna konwersja modułu

Przekonwertuj projekt z listą zadań na TypeScript. Zdefiniuj typ `Zadanie` i używaj go we wszystkich komponentach. Napraw wszystkie błędy kompilatora, zgłaszane w terminalu komendą `npx tsc --noEmit` (uruchomioną w katalogu projektu z lekcji, np. z Zadania 1).

---

# Podsumowanie

## Kluczowe wnioski

- Pliki z JSX mają rozszerzenie `.tsx`, a pozostałe pliki `.ts`.
- Typy propsów opisujesz za pomocą `type` lub `interface`.
- `useState` wnioskuje typ z wartości początkowej lub przyjmuje typ jawny.
- Zdarzenia Reacta mają typy, np. `MouseEvent<HTMLButtonElement>`.

## Najczęstsze błędy

- Zapomnienie o zmianie rozszerzenia pliku z JSX na `.tsx`.
- Brak instalacji `@types/react`.
- Użycie `any` zamiast właściwego typu.
- Nieoznaczenie pola w propsach jako opcjonalnego znakiem `?`.

## Dobre praktyki

- Opisuj typy blisko komponentów, w których są używane.
- Unikaj `any`, bo wyłącza sprawdzanie typów.
- Sprawdzaj błędy komendą `npx tsc --noEmit`.
- Używaj skrótu Shift + Alt + F do autoformatowania kodu w VS Code.

## Co dalej?

Sprawdź typowanie hooków `useRef`, `useReducer` oraz kontekstu React. Spróbuj również typowania komponentów z generykami.
