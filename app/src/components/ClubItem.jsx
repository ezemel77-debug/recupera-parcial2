function Club({ club: club, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg p-4 text-center cursor-pointer shadow-md hover:-translate-y-1 transition"
    >
      <img
        src={club.urIimagenLogo}
        alt={club.nombre}
        className="w-full h-40 object-cover rounded-md"
      />
      <h3 className="text-lg font-semibold mt-3">{club.nombre}</h3>
      <p className="text-green-600 font-bold">${club.direccion}</p>
    </div>
  );
}

export default Club;
