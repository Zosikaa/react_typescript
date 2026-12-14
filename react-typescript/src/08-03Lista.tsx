/*

Utwórz komponent `Lista` w pliku `.tsx`, który przyjmuje propsa `elementy` typu `string[]`
i wyświetla je w liście `ul`. Dodaj w `App.tsx` przykładową tablicę z kilkoma elementami.
Zbuduj projekt poleceniem `npm run build` i sprawdź, czy kompilacja zakończyła się sukcesem.

*/

type ListaProps = {
    elementy: string[];
}

function Lista({elementy}: ListaProps) {
    return (
        <ul>
            {elementy.map((element, index) => (
                <li key={index}> {element} </li>
            ))}
        </ul>
    );
}

export default Lista;