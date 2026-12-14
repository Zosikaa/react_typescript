/*

W pliku `src/tekst.ts` utwórz funkcję, która przyjmuje tekst i zwraca go zapisany wielkimi literami.
Wykorzystaj tę funkcję w komponencie `App` i wyświetl wynik na stronie.

*/

import zamienNaWielkieLitery from "./08-02tekst1";

type TekstProps = {
    tekst: string;
}

function Tekst({ tekst }: TekstProps) {
    return <p> {zamienNaWielkieLitery(tekst)} </p>;
}

export default Tekst;