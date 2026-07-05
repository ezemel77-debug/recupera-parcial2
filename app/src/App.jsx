import { useState } from "react";
import ClubLista from "./components/ClubLista";
import EventoLista from "./components/EventoLista";
// import ListaB from './components/ListaBebidas'
import ClubDetalle from "./components/ClubDetalle";
import EventoDetalle from "./components/EventoDetalle";

function App() {
  const [clubSeleccionadoId, setClubSeleccionadoId] = useState(null);
  const [eventoSeleccionadoId, setEventoSeleccionadoId] = useState(null);

  return (
    <>
      <h1 className=" bg-blue-100 text-center p-5 text-4xl font-bold ">
        Clubes y Eventos
      </h1>

      <hr />

      {eventoSeleccionadoId ? (
        <EventoDetalle
          id={eventoSeleccionadoId}
          onVolver={() => setEventoSeleccionadoId(null)}
        />
      ) : (
        <EventoLista onSeleccionar={setEventoSeleccionadoId} />
      )}

      <hr />

      {clubSeleccionadoId ? (
        <ClubDetalle
          id={clubSeleccionadoId}
          onVolver={() => setClubSeleccionadoId(null)}
        />
      ) : (
        <ClubLista onSeleccionar={setClubSeleccionadoId} />
      )}
    </>
  );
}

export default App;
