import { Sun, Moon } from "lucide-react";
import { useState } from "react";

// type bgMode = "dark" | "light";

const Navbar = () => {
  // const bgMode = "dark";
  const [isLightMode, setIsLightMode] = useState(true);

  const bgModeIcon = isLightMode ? <Sun /> : <Moon />;
  const links = ["Home", "About", "Projects", "Contact"];
  const active = false;
  return (
    <nav className="flex justify-center sticky top-0  ">
      <div className="flex  py-0.5 mt-3 px-1.5 border border-gray-300 rounded-full bg-(--surface) ">
        {links.map((link) => (
          <button
            key={link}
            className={`font-semibold px-4 py-3 rounded-full text-base tracking-tight  ${
              active ? "text-(--link) bg-(--tint)" : "text-zinc-500"
            }`}
          >
            {link}
          </button>
        ))}
        <button
          className={`font-semibold px-4 py-4 rounded-full text-base tracking-tight  ${
            active ? "text-(--link) bg-(--tint)" : "text-zinc-500"
          }`}
          onClick={() => setIsLightMode(!isLightMode)}
        >
          {bgModeIcon}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
