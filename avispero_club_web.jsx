import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Instagram, Tiktok, Users, History, Camera, Globe } from "lucide-react";

export default function AvisperoClub() {
  const [page, setPage] = useState("home");

  const navItems = [
    { id: "home", label: "Historia", icon: <History className="w-4 h-4 mr-2" /> },
    { id: "galeria", label: "Fotos", icon: <Camera className="w-4 h-4 mr-2" /> },
    { id: "miembros", label: "Miembros", icon: <Users className="w-4 h-4 mr-2" /> },
    { id: "amigos", label: "Amigos del Club", icon: <Globe className="w-4 h-4 mr-2" /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 text-gray-100 font-sans">
      <header className="bg-yellow-600 text-black p-4 flex justify-between items-center shadow-lg">
        <h1 className="text-2xl font-bold tracking-wider">EL AVISPERO 🐝</h1>
        <div className="space-x-2">
          {navItems.map((item) => (
            <Button
              key={item.id}
              variant={page === item.id ? "default" : "secondary"}
              className={`bg-yellow-500 text-black hover:bg-yellow-400 transition ${page === item.id ? 'ring-2 ring-yellow-300' : ''}`}
              onClick={() => setPage(item.id)}
            >
              {item.icon}
              {item.label}
            </Button>
          ))}
        </div>
      </header>

      <main className="p-8">
        {page === "home" && <Historia />}
        {page === "galeria" && <Galeria />}
        {page === "miembros" && <Miembros />}
        {page === "amigos" && <Amigos />}
      </main>

      <footer className="bg-black text-yellow-500 py-4 text-center border-t border-yellow-600">
        <div className="flex justify-center space-x-6 mb-2">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <Instagram className="w-6 h-6 hover:text-yellow-300 transition" />
          </a>
          <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">
            <Tiktok className="w-6 h-6 hover:text-yellow-300 transition" />
          </a>
        </div>
        <p className="text-sm">© {new Date().getFullYear()} Club El Avispero - Todos los derechos reservados</p>
      </footer>
    </div>
  );
}

function Historia() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="max-w-3xl mx-auto bg-gray-800/80 backdrop-blur-md shadow-2xl border border-yellow-600">
        <CardContent className="p-6">
          <h2 className="text-3xl font-bold mb-4 text-center text-yellow-400">Nuestra Historia</h2>
          <p className="text-lg leading-relaxed text-justify text-gray-200">
            El Avispero nació del rugir de los motores y la hermandad sobre dos ruedas. Fundado por apasionados del motociclismo,
            el club reúne a aventureros que disfrutan la carretera, la camaradería y el espíritu libre. Desde sus primeros días,
            El Avispero se ha convertido en un símbolo de unión, amistad y respeto entre los moteros de Ecuador.
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function Galeria() {
  const fotos = [
    "/img/ride1.jpg",
    "/img/ride2.jpg",
    "/img/meetup1.jpg",
    "/img/evento.jpg",
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h2 className="text-3xl font-bold mb-6 text-center text-yellow-400">Galería de Recorridos</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {fotos.map((foto, i) => (
          <motion.img
            key={i}
            src={foto}
            alt={`Foto ${i + 1}`}
            className="rounded-2xl shadow-lg hover:scale-105 transition duration-300 border border-yellow-600"
            whileHover={{ scale: 1.05 }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function Miembros() {
  const miembros = [
    { nombre: "Charlie", rol: "Fundador" },
    { nombre: "Andrés", rol: "Piloto Senior" },
    { nombre: "Daniela", rol: "RRPP" },
    { nombre: "Luis", rol: "Mecánico" },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <h2 className="text-3xl font-bold mb-6 text-center text-yellow-400">Miembros del Club</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        {miembros.map((m, i) => (
          <Card key={i} className="bg-gray-800/80 text-center border border-yellow-600 shadow-lg">
            <CardContent className="p-4">
              <h3 className="text-xl font-semibold text-yellow-300">{m.nombre}</h3>
              <p className="text-gray-400">{m.rol}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  );
}

function Amigos() {
  const amigos = [
    { nombre: "Vespa Club Ecuador", enlace: "https://vespaclubecuador.com", logo: "/img/vespa-logo.png" },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <h2 className="text-3xl font-bold mb-6 text-center text-yellow-400">Amigos del Avispero</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {amigos.map((a, i) => (
          <a key={i} href={a.enlace} target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition">
            <Card className="p-4 bg-gray-800/80 text-center border border-yellow-600 w-48 shadow-lg">
              <img src={a.logo} alt={a.nombre} className="w-20 h-20 mx-auto mb-2 rounded-full border border-yellow-400" />
              <p className="font-semibold text-yellow-300">{a.nombre}</p>
            </Card>
          </a>
        ))}
      </div>
    </motion.div>
  );
}
