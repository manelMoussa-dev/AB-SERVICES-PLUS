"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Globe, Code2, BarChart3, Users, Wrench, Rocket } from "lucide-react";

const ORBIT = [
  { Icon: Globe, label: "Web" },
  { Icon: Code2, label: "Apps" },
  { Icon: BarChart3, label: "Power BI" },
  { Icon: Users, label: "Partenaires" },
  { Icon: Wrench, label: "Support" },
  { Icon: Rocket, label: "Digital" },
];

export default function HeroAnimation() {
  const still = useReducedMotion();
  const R = 47; // rayon de l'orbite en % de la largeur
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[min(620px,100%)]" aria-hidden="false">
      {/* halo lumineux pulsant */}
      <motion.div
        className="absolute inset-[8%] rounded-full bg-brand-grad blur-3xl"
        animate={still ? undefined : { opacity: [0.25, 0.55, 0.25], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* anneaux */}
      <div className="absolute inset-[4%] rounded-full border border-dashed border-brand/40" />
      <div className="absolute inset-[22%] rounded-full border border-brand/20" />

      {/* orbite : icônes qui tournent autour du logo */}
      <motion.div
        className="absolute inset-0"
        animate={still ? undefined : { rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {ORBIT.map(({ Icon, label }, i) => {
          const a = (360 / ORBIT.length) * i;
          const rad = (a * Math.PI) / 180;
          const x = 50 + R * Math.sin(rad);
          const y = 50 - R * Math.cos(rad);
          return (
            <div key={label} className="absolute" style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-50%)" }}>
              <motion.div
                className="grid h-12 w-12 place-items-center rounded-2xl sm:h-14 sm:w-14 bg-white text-ink shadow-xl ring-2 ring-brand"
                animate={still ? undefined : { rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                title={label}
              >
                <Icon size={26} />
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      {/* carte centrale : le centrage est sur le conteneur, l'animation sur l'enfant (sinon Framer écrase le translate) */}
      <div className="absolute inset-0 grid place-items-center">
        <motion.div
          className="w-[68%] rounded-3xl bg-white p-3 shadow-[0_30px_60px_rgba(0,0,0,.55)]"
          animate={still ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image src="/logo.png" alt="Logo AB SERVICES+ : innovation et collaboration" width={1536} height={1024} priority />
        </motion.div>
      </div>

      {/* petits carrés pixel (comme le logo) qui scintillent */}
      {[[8, 12], [88, 20], [92, 70], [12, 82], [50, 2]].map(([l, t], i) => (
        <motion.span
          key={i}
          className="absolute h-3 w-3 rounded-[3px] bg-brand"
          style={{ left: `${l}%`, top: `${t}%` }}
          animate={still ? undefined : { opacity: [0.2, 1, 0.2], y: [0, -8, 0] }}
          transition={{ duration: 3 + i * 0.6, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}
    </div>
  );
}
