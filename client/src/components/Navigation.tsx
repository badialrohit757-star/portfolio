import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center pointer-events-none mix-blend-difference">
      <Link href="/" className="pointer-events-auto">
        <span className="font-display font-bold text-2xl tracking-tighter text-white hover:text-rave-green transition-colors cursor-pointer">
          PORTFOLIO<span className="text-rave-purple">.V2</span>
        </span>
      </Link>

      <ul className="flex gap-8 pointer-events-auto backdrop-blur-sm px-6 py-3 rounded-full border border-white/10 bg-black/20">
        {links.map((link) => (
          <li key={link.href} className="relative">
            <Link href={link.href}>
              <span
                className={cn(
                  "font-mono text-sm uppercase tracking-widest cursor-pointer transition-colors hover:text-white",
                  location === link.href ? "text-rave-green" : "text-gray-400"
                )}
              >
                {link.label}
              </span>
            </Link>
            {location === link.href && (
              <motion.div
                layoutId="nav-underline"
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-rave-green shadow-[0_0_10px_#39ff14]"
              />
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
