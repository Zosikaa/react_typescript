import './App.css'

//ZADANIA 08

import Licznik from "./08-01Licznik";
import Tekst from "./08-02Tekst";
import Lista from "./08-03Lista";

//ZADANIA 09

import KartaUzytkownika from "./09-01KartaUzytkownika";

function App() {
  return (
    <>

    <div>
      //ZADANIA 08
      <Licznik poczatek = {5} />
      <Licznik poczatek = {10} />
      <Tekst tekst = "Hello world!" />
      <Lista elementy = {["Japko", "Banana", "Mandarynk"]} />
    </div>

    <div>
      //ZADANIA 09
      <KartaUzytkownika imie = "Jan" email = "jan@example.com" />
      <KartaUzytkownika imie = "Anna" email = "anna@example.com" aktywny = {true} />
    </div>


  </>);
}

export default App;