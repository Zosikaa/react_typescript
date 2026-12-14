# React + TypeScript: Nowy projekt z Vite

> **Uwaga:** Kod w przykładach wymaga weryfikacji pod kątem aktualnej wersji szablonu Vite (`react-ts`) przed użyciem.

## Cele lekcji

Na tej lekcji utworzysz projekt React z TypeScriptem za pomocą narzędzia Vite.
Poznasz strukturę projektu, różnice między plikami `.tsx` i `.ts` oraz sposób
uruchamiania i budowania aplikacji. Umiejętność założenia poprawnie skonfigurowanego
projektu jest podstawą pracy nad każdą aplikacją webową.

## Co będziesz umieć po tej lekcji?

- Utworzysz nowy projekt React + TypeScript za pomocą Vite.
- Opiszesz strukturę projektu i rolę najważniejszych plików.
- Rozróżnisz pliki `.tsx` i `.ts` oraz wiesz, do czego służy każdy z nich.
- Uruchomisz projekt w trybie deweloperskim i zbudujesz wersję produkcyjną.

---

# Informacje

## Ogólne informacje

React to biblioteka do budowania interfejsów użytkownika z komponentów.
TypeScript to język będący nadzbiorem JavaScriptu, który dodaje typy danych
i pozwala wykrywać błędy jeszcze przed uruchomieniem programu.
Vite (czytaj: "wit") to narzędzie do uruchamiania i budowania projektów webowych.

Przykłady:

- Komponent (component) - funkcja zwracająca fragment interfejsu w postaci JSX
- JSX (JavaScript XML) - składnia pozwalająca pisać znaczniki HTML w kodzie TypeScript
- Vite - narzędzie do uruchamiania i budowania projektu
- Node.js - środowisko uruchomieniowe JavaScript, wymagane do działania Vite i npm

## Tworzenie projektu za pomocą Vite

Projekt tworzymy poleceniem `npm create vite@latest` z szablonem `react-ts`.
Szablon zawiera gotową konfigurację React i TypeScriptu.

## Struktura projektu React + TS

Po utworzeniu projektu zobaczysz m.in. następujące pliki i foldery:

- `index.html` - główny plik HTML, do którego React wstawia aplikację
- `package.json` - lista zależności i skryptów uruchomieniowych
- `tsconfig.json` - konfiguracja kompilatora TypeScript
- `vite.config.ts` - konfiguracja narzędzia Vite
- `src/` - folder z kodem źródłowym aplikacji
- `src/main.tsx` - punkt wejścia, który montuje komponent `App` w przeglądarce
- `src/App.tsx` - główny komponent aplikacji
- `public/` - pliki statyczne dostępne bezpośrednio (np. ikony)

## Pliki .tsx i .ts

Plik `.tsx` może zawierać kod JSX, czyli znaczniki HTML w kodzie TypeScript.
Plik `.ts` zawiera wyłącznie kod TypeScript, bez znaczników JSX.
Komponenty piszemy w plikach `.tsx`, a funkcje pomocnicze i typy – w plikach `.ts`.

## Uruchamianie i budowanie projektu

- `npm install` - instaluje zależności z pliku `package.json`
- `npm run dev` - uruchamia serwer deweloperski z automatycznym odświeżaniem
- `npm run build` - sprawdza typy i tworzy zoptymalizowaną wersję w folderze `dist/`
- `npm run preview` - uruchamia lokalnie zbudowaną wersję aplikacji

---

# Przydatne funkcje / składnia / itd

## Polecenie npm create vite

### Opis

Polecenie tworzy nowy projekt w podanym folderze z wybranym szablonem.

### Składnia

```bash
npm create vite@latest nazwa-projektu -- --template react-ts
```

### Przykład

```bash
# Tworzy folder moj-projekt z gotowym szablonem React + TypeScript
npm create vite@latest moj-projekt -- --template react-ts

# Wchodzi do folderu projektu
cd moj-projekt

# Instaluje zależności z pliku package.json
npm install
```

Po wykonaniu poleceń w folderze `moj-projekt` pojawią się pliki projektu,
a w terminalu zobaczysz komunikat o zakończonej instalacji.

### Ćwiczenie

Utwórz w wybranym folderze projekt o nazwie `zadanie-react` i sprawdź,
czy w jego głównym katalogu znajduje się plik `package.json`.

## Skrypty npm: dev i build

### Opis

Skrypty zdefiniowane w `package.json` uruchamiają projekt w różnych trybach.
Skrypt `dev` służy do pracy, a `build` do przygotowania wersji produkcyjnej.

### Składnia

```bash
npm run dev
npm run build
```

### Przykład

```bash
# Uruchamia serwer deweloperski, np. pod adresem http://localhost:5173
npm run dev

# Sprawdza typy TypeScript i tworzy pliki w folderze dist/
npm run build
```

Po `npm run dev` w terminalu pojawi się adres aplikacji.
Po `npm run build` w terminalu pojawi się komunikat o utworzeniu folderu `dist/`.

### Ćwiczenie

Uruchom projekt w trybie deweloperskim, a następnie zatrzymaj serwer
skrótem `Ctrl + C`. Zbuduj projekt i sprawdź, czy powstał folder `dist/`.

---

# Przykłady

## Komponent w pliku .tsx

### Opis

Komponent przyjmuje dane przez propsy. Typ propsów opisujemy w TypeScript.

### Składnia

```tsx
type NazwaProps = {
	pole: typ;
};

function NazwaKomponentu({ pole }: NazwaProps) {
	return <div>{pole}</div>;
}

export default NazwaKomponentu;
```

### Przykład

Plik `src/Powitanie.tsx`:

```tsx
// Typ opisuje propsy komponentu - imie musi być tekstem
type PowitanieProps = {
	imie: string;
};

// Komponent zwraca znacznik h2 z podstawionym imieniem
function Powitanie({ imie }: PowitanieProps) {
	return <h2>Witaj, {imie}!</h2>;
}

export default Powitanie;
```

Plik `src/App.tsx`:

```tsx
// Importujemy komponent z sąsiedniego pliku
import Powitanie from "./Powitanie";

// Główny komponent aplikacji wyświetla dwa powitania
function App() {
	return (
		<main>
			{/* Wyświetla tekst: Witaj, Anna! */}
			<Powitanie imie="Anna" />
			{/* Wyświetla tekst: Witaj, Jan! */}
			<Powitanie imie="Jan" />
		</main>
	);
}

export default App;
```

Oczekiwany wynik w przeglądarce: dwa nagłówki "Witaj, Anna!" i "Witaj, Jan!".

### Ćwiczenie

Dodaj w `App.tsx` trzeci komponent `Powitanie` z własnym imieniem
i sprawdź, czy w przeglądarce pojawia się nowy nagłówek.

## Funkcja w pliku .ts

### Opis

Plik `.ts` przechowuje funkcje pomocnicze, które mogą być używane w komponentach.

### Składnia

```ts
export function nazwaFunkcji(parametr: typ): typWyniku {
	return wynik;
}
```

### Przykład

Plik `src/liczby.ts`:

```ts
// Funkcja przyjmuje dwie liczby i zwraca ich sumę
export function dodaj(a: number, b: number): number {
	return a + b;
}
```

Plik `src/App.tsx`:

```tsx
// Importujemy funkcję z pliku .ts
import { dodaj } from "./liczby";

function App() {
	// Wynik to 7, bo 3 + 4 = 7
	const wynik: number = dodaj(3, 4);

	// Wyświetla tekst: Wynik: 7
	return <p>Wynik: {wynik}</p>;
}

export default App;
```

### Ćwiczenie

Dodaj w `src/liczby.ts` funkcję `mnoz`, która zwraca iloczyn dwóch liczb,
a następnie wyświetl jej wynik w `App.tsx`.

---

# Zadania

## Zadanie 1: [ŁATWE] Nowy projekt

Utwórz projekt React + TypeScript o nazwie `pierwszy-projekt` za pomocą Vite.
Uruchom go w trybie deweloperskim i sprawdź w przeglądarce, czy aplikacja działa.

## Zadanie 2: [ŚREDNIE] Własny komponent

W folderze `src/` utwórz plik `Licznik.tsx` z komponentem `Licznik`,
który przyjmuje propsa `poczatek` typu `number` i wyświetla go w znaczniku `p`.
Użyj komponentu dwukrotnie w `App.tsx` z różnymi wartościami.

## Zadanie 3: [TRUDNE] Plik .ts z logiką

W pliku `src/tekst.ts` utwórz funkcję, która przyjmuje tekst i zwraca go zapisany wielkimi literami.
Wykorzystaj tę funkcję w komponencie `App` i wyświetl wynik na stronie.

## Zadanie 4: [EXPERT] Budowanie projektu

Utwórz komponent `Lista` w pliku `.tsx`, który przyjmuje propsa `elementy` typu `string[]`
i wyświetla je w liście `ul`. Dodaj w `App.tsx` przykładową tablicę z kilkoma elementami.
Zbuduj projekt poleceniem `npm run build` i sprawdź, czy kompilacja zakończyła się sukcesem.

---

# Podsumowanie

## Kluczowe wnioski

- Vite tworzy projekt React + TypeScript jednym poleceniem.
- Komponenty piszemy w plikach `.tsx`, a logikę pomocniczą w plikach `.ts`.
- Skrypt `npm run dev` uruchamia aplikację, a `npm run build` przygotowuje wersję produkcyjną.

## Najczęstsze błędy

- Uruchamianie poleceń poza folderem projektu.
- Brak wykonania `npm install` przed uruchomieniem aplikacji.
- Użycie znaczników JSX w pliku `.ts` zamiast `.tsx`.
- Brak typów w propsach komponentu.

## Dobre praktyki

- Komponenty dziel na osobne pliki w folderze `src/`.
- Zawsze opisuj typy propsów i parametrów funkcji.
- Sprawdzaj błędy w terminalu i w konsoli przeglądarki.

## Co dalej?

Spróbuj rozbudować projekt o kolejne komponenty i przekazywanie danych między nimi.
Zapoznaj się z dokumentacją React i TypeScriptu, aby poznać więcej możliwości.
