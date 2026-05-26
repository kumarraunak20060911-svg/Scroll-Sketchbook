import { motion } from "framer-motion";
import { FaRocket } from "react-icons/fa";
import "./App.css";

function App() {
  return (
    <div className="app">

      <section className="hero">

        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Beyond The Universe
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          An immersive scroll storytelling experience
        </motion.p>

        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <FaRocket size={60} />
        </motion.div>

      </section>

      <section className="timeline">
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -200 }}
          transition={{ duration: 1 }}
          className="glass"
        >
          <h2>The Beginning</h2>
          <p>Humanity looked at the stars.</p>
        </motion.div>

        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 200 }}
          transition={{ duration: 1 }}
          className="glass"
        >
          <h2>The Journey</h2>
          <p>Technology pushed beyond limits.</p>
        </motion.div>
      </section>

      <section className="ending">
        <motion.h2
          whileInView={{ scale: [0.5, 1] }}
          transition={{ duration: 1 }}
        >
          Explore Infinity
        </motion.h2>
      </section>

    </div>
  );
}

export default App;