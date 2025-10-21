import CardContacto from "../components/CardContacto";

export default function Contacto() {
  const cards = [
    {
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      titulo: "Exploración STEM",
      descripcion:
        "Descubre ciencia, tecnología, ingeniería y matemáticas con actividades interactivas.",
      link: "https://www.nasa.gov/stem/",
    },
    {
      image:
        "https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0?auto=format&fit=crop&w=800&q=80",
      titulo: "Creatividad Digital",
      descripcion:
        "Diseña, programa y crea proyectos que combinan innovación y arte.",
      link: "https://www.canva.com/",
    },
    {
      image:
        "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80",
      titulo: "Mentorías Inspiradoras",
      descripcion:
        "Conecta con mujeres líderes en tecnología que te acompañarán en tu camino.",
      link: "https://www.frontendmentor.io/",
    },
    {
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      titulo: "Comunidad Inclusiva",
      descripcion:
        "Comparte ideas, sueña en grande y trabaja en equipo con otras chicas como tú.",
      link:"https://www.crackthecode.la/",  
      
    },
    {
      image:
        "https://thumbs.dreamstime.com/b/objetivos-de-desarrollo-sostenible-la-tecnolog%C3%ADa-verde-sdg-%C3%A1rbol-creciendo-en-tierra-con-fondo-azul-abstracto-ambiental-terrenal-233361930.jpg",
      titulo: "Innovación Sostenible",
      descripcion:
        "Aprende cómo la tecnología puede ayudar a cuidar el planeta con proyectos ecológicos.",
      link:"https://keepcoding.io/blog/programacion-sostenible/",
    },
    {
      image:
        "https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&w=800&q=80",
      titulo: "Soporte y Contacto",
      descripcion:
        "¿Tienes dudas o ideas? Nuestro equipo te responderá con entusiasmo y orientación.",
      link:"https://digitalmarketing.pe/?gad_source=1&gad_campaignid=15130383804&gbraid=0AAAAADhxCjd8QxopR3xld8krF_kMt6Ug-&gclid=CjwKCAjwu9fHBhAWEiwAzGRC__UVtPj07KDD0O4wHu85ApQ8n6P-m-c5JGsSWJLpMNL7x65ti5fvQhoCkbAQAvD_BwE",
    },
  ];

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Encabezado */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-center">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
            ¡Conectemos!
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-100">
            ¿Quieres aprender, crear y compartir tus ideas en ciencia y
            tecnología? En TechBloom encontrarás talleres, mentorías y una
            comunidad que te inspira a crecer y soñar en grande.
          </p>
        </div>
      </section>

      {/* Cards dinámicas */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-gray-800">
          ¿En qué podemos ayudarte?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {cards.map((card, i) => (
            <CardContacto
              key={i}
              image={card.image}
              titulo={card.titulo}
              descripcion={card.descripcion}
              link={card.link}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

