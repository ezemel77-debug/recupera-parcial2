function Evento({ evento: evento, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg p-4 text-center cursor-pointer shadow-md hover:-translate-y-1 transition"
    >
      <img
        src={evento.urIimagenBanner}
        alt={evento.titulo}
        className="w-full h-40 object-cover rounded-md"
      />
      <h3 className="text-lg font-semibold mt-3">{evento.titulo}</h3>
      <p className="text-green-600 font-bold">${evento.costoInscripcion}</p>
    </div>
  );
}

export default Evento;
