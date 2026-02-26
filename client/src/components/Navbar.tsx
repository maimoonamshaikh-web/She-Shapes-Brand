import { Link as ScrollLink } from "react-scroll";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", to: "about" },
    { name: "Services", to: "services" },
    { name: "Why Me", to: "why-me" },
    { name: "Blog", to: "/blog", isPage: true },
    { name: "Contact", to: "contact" },
  ];

  const NavItem = ({ link, mobile = false }: { link: any, mobile?: boolean }) => {
    const baseClass = mobile 
      ? "block py-2 text-base font-medium font-sans" 
      : "cursor-pointer text-sm font-medium transition-colors hover:text-accent font-sans";

    if (link.isPage) {
      return (
        <Link href={link.to}>
          <a className={baseClass} onClick={() => mobile && setIsOpen(false)}>{link.name}</a>
        </Link>
      );
    }

    if (location !== "/") {
      return (
        <Link href={"/#" + link.to}>
          <a className={baseClass} onClick={() => mobile && setIsOpen(false)}>{link.name}</a>
        </Link>
      );
    }

    return (
      <ScrollLink
        to={link.to}
        smooth={true}
        duration={500}
        offset={-100}
        className={baseClass}
        onClick={() => mobile && setIsOpen(false)}
      >
        {link.name}
      </ScrollLink>
    );
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-[hsl(var(--cream))] border-b border-border shadow-sm py-4" : "bg-transparent py-6"
      )}
    >
      <div className="container max-w-[1200px] mx-auto px-4 md:px-8 flex justify-between items-center">
        <Link href="/">
          <a className="flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 rounded-full bg-[#E8E4DE] border-2 border-dashed border-[#E91E8C] flex-shrink-0" />
            <span className="text-2xl font-bold font-serif tracking-tight text-gradient">
              she shapes brands
            </span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <NavItem key={link.name} link={link} />
          ))}
          <ScrollLink
            to="contact"
            smooth={true}
            duration={500}
            className="px-6 py-2.5 rounded-full bg-black text-white text-sm font-semibold hover:opacity-90 transition-all font-sans cursor-pointer"
          >
            Work With Me
          </ScrollLink>
        </div>

        {/* Mobile Nav Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[hsl(var(--cream))] border-b border-border p-4 shadow-lg animate-in slide-in-from-top-5">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <NavItem key={link.name} link={link} mobile />
            ))}
            <ScrollLink
              to="contact"
              smooth={true}
              duration={500}
              className="w-full text-center px-6 py-2.5 rounded-full bg-black text-white text-sm font-semibold font-sans"
              onClick={() => setIsOpen(false)}
            >
              Work With Me
            </ScrollLink>
          </div>
        </div>
      )}
    </nav>
  );
}
