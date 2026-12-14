/*

W folderze `src/` utwórz plik `Licznik.tsx` z komponentem `Licznik`,
który przyjmuje propsa `poczatek` typu `number` i wyświetla go w znaczniku `p`.
Użyj komponentu dwukrotnie w `App.tsx` z różnymi wartościami.

*/

type LicznikProps = {
  poczatek: number;
};

function Licznik({ poczatek }: LicznikProps) {
  return <p> {poczatek} </p>;
}

export default Licznik;