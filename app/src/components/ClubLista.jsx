import { useEffect, useState } from "react";
import axios from "axios";
import Club from "./ClubItem";

const API_URL = "http://localhost:3000/api";

function ClubLista({ onSeleccionar }) {
  const [clubes, setClubes] = useState([]);

  useEffect(() => {
    const fetchClubes = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/clubes`);
        setClubes(data);
      } catch (err) {
        console.error(err);
        setError("Error al cargar los clubes");
      } finally {
        setCargando(false);
      }
    };
    fetchClubes();
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        Nuestros Clubes
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {clubes.map((club) => (
          <Club
            key={club.id}
            club={club}
            onClick={() => onSeleccionar(club.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default ClubLista;
