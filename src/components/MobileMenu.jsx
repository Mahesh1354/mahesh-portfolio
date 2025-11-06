import React from "react";

export const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  // Navigation items
  const menuItems = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <div
      className={`fixed top-0 left-0 w-full z-40 flex flex-col items-center justify-center
        bg-white/95 dark:bg-[rgba(10,10,10,0.95)] backdrop-blur-lg
        transition-all duration-300 ease-in-out
        ${
          menuOpen
            ? "h-screen opacity-100 pointer-events-auto"
            : "h-0 opacity-0 pointer-events-none"
        }
      `}
      role="dialog"
      aria-modal="true"
      aria-hidden={!menuOpen}
    >
      {/* Close Button */}
      <button
        onClick={handleLinkClick}
        className={`absolute top-6 right-6 text-black dark:text-white text-4xl focus:outline-none cursor-pointer transition-opacity duration-300 ${
          menuOpen ? "opacity-100" : "opacity-0"
        }`}
        aria-label="Close Menu"
      >
        &times;
      </button>

      {/* Menu Items */}
      <nav className="flex flex-col items-center space-y-8">
        {menuItems.map((item, index) => (
          <a
            key={item.href}
            href={item.href}
            onClick={handleLinkClick}
            className={`text-3xl font-semibold text-black dark:text-white transform transition-all duration-500 hover:text-blue-500 ${
              menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{
              transitionDelay: menuOpen ? `${index * 100 + 200}ms` : "0ms",
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
};
