import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 flex flex-col items-center justify-center px-6 py-16">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-lg bg-gray-50 shadow-lg rounded-xl p-8"
      >
        <h2 className="text-3xl font-bold text-center mb-6">Contact Us</h2>
        <form action="https://formspree.io/f/mzzggdzj" method="POST" className="space-y-4">
          <div>
            <label className="block mb-1 font-semibold">Name</label>
            <input type="text" name="name" required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500" />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Email</label>
            <input type="email" name="_replyto" required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500" />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Message</label>
            <textarea name="message" rows={5} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"></textarea>
          </div>
          <button type="submit" className="w-full py-3 bg-pink-600 text-white font-bold rounded-lg hover:bg-pink-700 transition">
            Send Message
          </button>
        </form>
      </motion.div>
    </div>
  );
}
