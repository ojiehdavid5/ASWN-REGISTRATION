// import React from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, Clock, Sparkles } from "lucide-react";
import { RegistrationForm } from "./components/RegistrationForm";
// import { AdminPanel } from "./components/AdminPanel";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const iconContainerVariants = {
  hidden: { scale: 0, rotate: -180 },
  show: {
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 150,
      damping: 12,
    },
  },
  hover: {
    scale: 1.1,
    rotate: 5,
    transition: { duration: 0.3 },
  },
};

export function App() {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#010a07] font-['Inter']">
      {/* Left Side - Hero/Branding with Image */}
      <motion.div
        className="lg:w-1/2 relative overflow-hidden flex flex-col justify-between min-h-[50vh] lg:min-h-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Background Image */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://cdn.magicpatterns.com/uploads/hBfHDSqJHfbiXCPNwcN2Gv/IMG_6804.png')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />

        {/* Dark gradient overlay to ensure text readability if needed, though the image is the main focus */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#010a07] via-[#010a07]/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#010a07]" />

        {/* Content over image (optional, as the image already has text, but we can add supplementary info or just let the image shine) */}
        <div className="relative z-20 p-8 lg:p-16 flex flex-col h-full justify-end lg:justify-center opacity-0 lg:opacity-100">
          {/* We keep this hidden on mobile so it doesn't cover the flyer, and subtle on desktop */}
          <motion.div
            initial={{
              opacity: 0,
              x: -20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="hidden lg:block max-w-md"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="inline-block px-4 py-1.5 bg-[#00FF41]/10 border border-[#00FF41]/30 rounded-full text-[#00FF41] text-sm font-semibold tracking-widest uppercase mb-6"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                ASWN Presents
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <h1 className="text-5xl xl:text-7xl font-bold font-['Oswald'] tracking-tight mb-2 text-white uppercase leading-none">
                Life After <br />
                <motion.span
                  className="text-[#00FF41] block"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  School
                </motion.span>
              </h1>
            </motion.div>

            <motion.div
              className="mt-12 space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              <motion.div
                variants={itemVariants}
                whileHover={{ x: 8 }}
                className="flex items-center space-x-4 text-emerald-50 group cursor-pointer"
              >
                <motion.div
                  className="w-10 h-10 rounded-full bg-emerald-900/50 flex items-center justify-center border border-emerald-800/50"
                  variants={iconContainerVariants}
                  whileHover="hover"
                >
                  <Calendar className="w-5 h-5 text-[#00FF41]" />
                </motion.div>
                <motion.span
                  className="font-medium tracking-wide"
                  animate={{ color: ["#a3e635", "#86efac", "#a3e635"] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  10TH APRIL, 2026
                </motion.span>
              </motion.div>

              <motion.div
                variants={itemVariants}
                whileHover={{ x: 8 }}
                className="flex items-center space-x-4 text-emerald-50 group cursor-pointer"
              >
                <motion.div
                  className="w-10 h-10 rounded-full bg-emerald-900/50 flex items-center justify-center border border-emerald-800/50"
                  variants={iconContainerVariants}
                  whileHover="hover"
                >
                  <Clock className="w-5 h-5 text-[#00FF41]" />
                </motion.div>
                <motion.span
                  className="font-medium tracking-wide"
                  animate={{ color: ["#a3e635", "#86efac", "#a3e635"] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                >
                  12:00 PM
                </motion.span>
              </motion.div>

              <motion.div
                variants={itemVariants}
                whileHover={{ x: 8 }}
                className="flex items-center space-x-4 text-emerald-50 group cursor-pointer"
              >
                <motion.div
                  className="w-10 h-10 rounded-full bg-emerald-900/50 flex items-center justify-center border border-emerald-800/50"
                  variants={iconContainerVariants}
                  whileHover="hover"
                >
                  <MapPin className="w-5 h-5 text-[#00FF41]" />
                </motion.div>
                <motion.span
                  className="font-medium tracking-wide"
                  animate={{ color: ["#a3e635", "#86efac", "#a3e635"] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                >
                  International Conference Center (ICC)
                </motion.span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Right Side - Form */}
      <motion.div
        className="lg:w-1/2 flex items-center justify-center p-6 lg:p-16 relative bg-[#010a07]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {/* Subtle background glow */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#00FF41]/5 blur-[120px] rounded-full pointer-events-none"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
        />

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00FF41_1px,transparent_1px),linear-gradient(to_bottom,#00FF41_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-[0.03] pointer-events-none" />

        <div className="w-full relative z-10">
          {/* Mobile Header (shows when image is stacked) */}
          <motion.div
            className="lg:hidden text-center mb-10"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold font-['Oswald'] text-white uppercase tracking-wide mb-2">
              Life After <span className="text-[#00FF41]">School</span>
            </h2>
            <motion.p
              className="text-emerald-400/80 text-sm font-medium tracking-widest uppercase"
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              10th April 2026 • 12PM • ICC
            </motion.p>
          </motion.div>

          <RegistrationForm />
        </div>
      </motion.div>
      {/* <AdminPanel /> */}
    </div>
  );
}
