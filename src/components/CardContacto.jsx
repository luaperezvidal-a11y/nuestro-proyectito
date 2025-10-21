export default function CardContacto({ image, titulo, descripcion, link }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 block group"
    >
      <div className="relative w-full h-48">
        <img
          src={image}
          alt={titulo}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>

      <div className="p-6 text-center">
        <h3 className="text-xl font-bold mb-2 text-gray-800">{titulo}</h3>
        <p className="text-gray-600 text-sm mb-4">{descripcion}</p>
        <span className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
          Ver más
        </span>
      </div>
    </a>
  );
}
