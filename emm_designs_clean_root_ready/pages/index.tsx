import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";

export default function HomePage() {
  const portfolioProjects = [
    {
      title: "TECNO Camon 40 Series Poster",
      image: "/tecno-camon-40.jpg",
      link: "/projects/tecno-camon-40"
    },
    {
      title: "Audi RS5 Ad Poster",
      image: "/audi-rs5.jpg",
      link: "/projects/audi-rs5"
    },
    {
      title: "Infinix Note 50 Pro Plus Poster",
      image: "/infinix-note-50.jpg",
      link: "/projects/infinix-note-50"
    },
  ];

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="bg-white text-gray-800">
      {/* Navbar */}
      <nav className="fixed w-full bg-white shadow-md z-50 px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-pink-600">EMM DESIGNS</h1>
        <div className="space-x-6 hidden md:flex">
          <Link href="/">Home</Link>
          <Link href="#portfolio">Portfolio</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section 
        className="relative h-screen overflow-hidden flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <video className="absolute top-0 left-0 w-full h-full object-cover" src="/slide.mp4" autoPlay muted loop />
        <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 flex flex-col items-center justify-center text-center text-white">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Creative Visuals by EMM DESIGNS</h2>
          <p className="text-lg md:text-xl mb-6">Turning ideas into visuals, and visuals into value.</p>
          <Link href="/contact">
            <button className="px-6 py-3 bg-pink-600 hover:bg-pink-700 rounded-lg shadow-lg text-white">Get in Touch</button>
          </Link>
        </div>
      </motion.section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-16 px-6 md:px-20">
        <h3 className="text-3xl font-bold text-center mb-12">Our Portfolio</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {portfolioProjects.map((project, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ scale: 1.05 }}
              className="shadow-lg rounded-xl overflow-hidden"
            >
              <img src={project.image} alt={project.title} className="w-full h-64 object-cover" />
              <div className="p-4">
                <h4 className="text-lg font-semibold">{project.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 text-center">
        <p>© {new Date().getFullYear()} EMM DESIGNS. All Rights Reserved.</p>
        <p className="mt-2">Email: mutisyaemmanuel101@gmail.com</p>
      </footer>
    </div>
  );
}
