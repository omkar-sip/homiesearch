import { motion } from "framer-motion";

export const HomePage = () => {
  return (
    <section className="space-y-4">
      <motion.h1
        className="text-3xl font-bold tracking-tight"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Find student-friendly rentals near your college.
      </motion.h1>
      <p className="max-w-2xl text-slate-600">
        HomieSearch is initialized with modular architecture for discovery, listings, property detail,
        and owner dashboard workflows.
      </p>
    </section>
  );
};
