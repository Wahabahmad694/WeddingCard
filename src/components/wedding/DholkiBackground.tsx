import { motion } from "framer-motion";

const Marigold = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    aria-hidden="true"
    className={className}
  >
    {Array.from({ length: 12 }).map((_, index) => (
      <ellipse
        key={index}
        cx="50"
        cy="22"
        rx="13"
        ry="25"
        fill="currentColor"
        transform={`rotate(${index * 30} 50 50)`}
      />
    ))}
    <circle cx="50" cy="50" r="16" fill="#8f3f17" />
    <circle cx="50" cy="50" r="8" fill="#f9c84b" />
  </svg>
);

const Dancer = ({ mirrored = false }: { mirrored?: boolean }) => (
  <svg
    viewBox="0 0 180 300"
    aria-hidden="true"
    className={`w-full ${mirrored ? "-scale-x-100" : ""}`}
  >
    <g fill="#6d2c11" stroke="#ffe08a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="91" cy="37" r="24" fill="#8f3f17" />
      <path d="M70 29c11-22 37-20 46 2-15-8-31-8-46-2Z" fill="#f7c441" />
      <path d="M83 58c-16 18-28 38-34 62l30 10 13-42 15 43 30-11c-8-27-20-47-36-62Z" fill="#a84a18" />
      <path d="M49 120c-21-18-33-43-36-67" fill="none" strokeWidth="10" />
      <path d="M13 53l-9-18M13 53l17-12" fill="none" strokeWidth="7" />
      <path d="M137 120c22-17 34-42 37-67" fill="none" strokeWidth="10" />
      <path d="M174 53l10-17M174 53l-17-12" fill="none" strokeWidth="7" />
      <path d="M79 130c-10 43-18 79-26 112l31 8 14-92 15 92 31-8c-8-34-16-70-25-112Z" fill="#7d3214" />
      <path d="M51 242c-10 21-22 39-34 53M144 242c10 21 22 39 34 53" fill="none" strokeWidth="11" />
      <path d="M18 295h35M127 295h35" fill="none" strokeWidth="9" />
      <path d="M71 150c13 10 26 10 39 0M67 177c16 11 31 11 47 0" fill="none" stroke="#f8ce58" strokeWidth="5" />
    </g>
  </svg>
);

const DholkiBackground = () => (
  <div className="absolute inset-0 overflow-hidden bg-[#d99419]">
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(circle at 50% 35%, rgba(255,238,166,.55), transparent 32%), radial-gradient(circle at 15% 72%, rgba(255,205,61,.38), transparent 26%), linear-gradient(145deg, #b86d12 0%, #f3b52b 48%, #e39a18 100%)",
      }}
    />

    <div className="absolute inset-0 dholki-floral-pattern opacity-35" />

    <motion.div
      className="absolute -left-8 top-12 w-40 sm:w-56 text-[#f5c644]"
      animate={{ rotate: [-2, 2, -2] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      <Marigold />
    </motion.div>
    <motion.div
      className="absolute -right-10 bottom-28 w-44 sm:w-64 text-[#f7b72c]"
      animate={{ rotate: [2, -2, 2] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    >
      <Marigold />
    </motion.div>

    <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-[#6f3511]/70 to-transparent" />
    <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#3b1b0d]/75 via-[#6d3512]/25 to-transparent" />

    <motion.div
      className="absolute left-[2%] top-[21%] w-[26vw] max-w-[190px] opacity-90"
      animate={{ y: [0, -9, 0], rotate: [-2, 2, -2] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <Dancer />
    </motion.div>
    <motion.div
      className="absolute right-[2%] top-[21%] w-[26vw] max-w-[190px] opacity-90"
      animate={{ y: [0, -10, 0], rotate: [2, -2, 2] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
    >
      <Dancer mirrored />
    </motion.div>

    <motion.div
      className="absolute left-1/2 top-[30%] w-[48vw] max-w-[360px] -translate-x-1/2 opacity-95"
      animate={{ y: [0, -7, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg viewBox="0 0 360 300" aria-hidden="true" className="w-full drop-shadow-[0_18px_22px_rgba(68,29,9,.45)]">
        <defs>
          <linearGradient id="dholki-wood" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7e3519" />
            <stop offset=".45" stopColor="#c56b27" />
            <stop offset="1" stopColor="#4f2113" />
          </linearGradient>
          <linearGradient id="dholki-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffe79a" />
            <stop offset=".5" stopColor="#d89a27" />
            <stop offset="1" stopColor="#fff0af" />
          </linearGradient>
        </defs>
        <ellipse cx="180" cy="147" rx="128" ry="82" fill="url(#dholki-wood)" stroke="#f5ce64" strokeWidth="7" />
        <ellipse cx="180" cy="147" rx="108" ry="64" fill="#b96026" stroke="#ffe79a" strokeWidth="4" />
        <ellipse cx="180" cy="147" rx="89" ry="49" fill="#f1bc55" opacity=".82" />
        <path d="M53 147c25 25 64 40 127 40s102-15 127-40" fill="none" stroke="#f8dc82" strokeWidth="8" />
        <path d="M67 132c20 33 65 50 113 50s93-17 113-50" fill="none" stroke="#773719" strokeWidth="12" />
        <path d="M70 165c31 33 70 46 110 46s79-13 110-46" fill="none" stroke="#ffd879" strokeWidth="5" />
        <circle cx="180" cy="147" r="24" fill="#7b3a18" stroke="url(#dholki-gold)" strokeWidth="6" />
        <circle cx="180" cy="147" r="8" fill="#ffe8a0" />
        <path d="M137 98c22-12 65-12 87 0M137 196c22 12 65 12 87 0" fill="none" stroke="#5f2a14" strokeWidth="6" strokeLinecap="round" />
        <path d="M43 147h-20M317 147h20" stroke="#f5ce64" strokeWidth="8" strokeLinecap="round" />
        <circle cx="18" cy="147" r="9" fill="#ffe79a" />
        <circle cx="342" cy="147" r="9" fill="#ffe79a" />
      </svg>
    </motion.div>

    <div className="absolute left-[8%] top-[20%] w-24 sm:w-32 text-[#f3ad23] opacity-80">
      <Marigold />
    </div>
    <div className="absolute right-[8%] top-[15%] w-20 sm:w-28 text-[#f6bd35] opacity-75">
      <Marigold />
    </div>

    <div className="absolute inset-x-0 top-0 h-3 bg-gradient-to-r from-transparent via-[#ffe58a]/80 to-transparent" />
  </div>
);

export default DholkiBackground;
