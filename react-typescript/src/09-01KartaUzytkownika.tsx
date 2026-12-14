/*

Napisz komponent `KartaUzytkownika` przyjmujący propsy `imie` (string), `email` (string) oraz opcjonalny `aktywny` (boolean). Wyświetl dane w karcie `div`.

*/

type KartaUzytkownikaProps = {
  imie: string;
  email: string;
  aktywny?: boolean;
};

function KartaUzytkownika({ imie, email, aktywny = false }: KartaUzytkownikaProps) {
  return (
    <div>
      <p> {imie} </p>
      <p> Email: {email} </p>
      <p> Status: {aktywny ? "Aktywny" : "Nieaktywny"} </p>
    </div>
  );
}

export default KartaUzytkownika;