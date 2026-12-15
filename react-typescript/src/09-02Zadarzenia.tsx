/*

Stwórz komponent z polem tekstowym i listą zapisanych wpisów. Stan listy ma być typowany jako tablica obiektów. Po kliknięciu przycisku dodaj wpisany tekst do listy. Typuj zdarzenia `onChange` oraz `onClick`.

*/


import { useState, ChangeEvent, MouseEvent } from "react";

type Wpis = {
  id: number;
  tekst: string;
};

function ListaWpisow() {
  const [tekst, setTekst] = useState<string>("");
  const [wpisy, setWpisy] = useState<Wpis[]>([]);

  return (
    <div>
      <input
        type="text"
        value={tekst}
        onChange={(zdarzenie: ChangeEvent<HTMLInputElement>) => {
          setTekst(zdarzenie.target.value);
        }}
      />

      <button
        onClick={(zdarzenie: MouseEvent<HTMLButtonElement>) => {
          setWpisy([
            ...wpisy,
            { id: wpisy.length + 1, tekst: tekst },
          ]);
          setTekst("");
        }}
      >
        Dodaj wpis
      </button>

      <ul>
        {wpisy.map((wpis) => (
          <li key={wpis.id}>{wpis.tekst}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListaWpisow;
