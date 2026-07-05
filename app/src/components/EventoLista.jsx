import { useEffect, useState } from "react";
import axios from "axios";
import Evento from "./EventoItem";

const API_URL = "http://localhost:3000/api";

function EventoLista({ onSeleccionar }) {
  const [eventos, setEventos] = useState([]);

  useEffect(() => {
    const fetchEventos = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/eventos`);
        setEventos(data);
      } catch (err) {
        console.error(err);
        setError("Error al cargar los eventos");
      } finally {
        setCargando(false);
      }
    };
    fetchEventos();
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        Nuestros Eventos
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {eventos.map((evnto) => (
          <Evento
            key={evnto.id}
            evento={evnto}
            onClick={() => onSeleccionar(evnto.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default EventoLista;
