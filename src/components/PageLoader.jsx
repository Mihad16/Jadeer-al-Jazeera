import { motion, AnimatePresence } from 'framer-motion';

export default function PageLoader({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] bg-cream-100 flex flex-col items-center justify-center p-6"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white border border-charcoal-200/70 p-2 shadow-lift flex items-center justify-center mb-5">
              <img
                src="/assets/images/logo.jpg"
                alt="Jadeed Al Jazeera Egg Trading LLC"
                className="w-full h-full object-contain"
              />
            </div>

            <p className="font-serif text-2xl font-bold text-charcoal tracking-tight">
              JADEED AL JAZEERA
            </p>
            <p className="text-[11px] uppercase tracking-[0.22em] text-charcoal-500 font-semibold mt-1 mb-5">
              Egg Trading LLC • UAE
            </p>

            {/* Minimal loading bar */}
            <div className="w-40 h-1 bg-charcoal-200/80 rounded-full overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-yolk-500 rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
