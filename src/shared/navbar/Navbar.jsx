import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "@/assets/images/logo.png";
import Button from "@/components/common/Button";
import Favourite from "@/components/common/icons/Favourite";
import { Title18 } from "@/components/common/Title";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHomePage = pathname === "/" || pathname === "/elite-property";

;

  const isActive = (path) => {
    if (path === "/") {
      return pathname === "/" || pathname.startsWith("/elite-horse");
    } else if (path === "/elite-property") {
      return pathname.startsWith("/elite-property");
    } else if (path === "/place-add") {
      return pathname.startsWith("/place-add");
    }
    return false;
  };
   const user_subscription =false

   const navlinks = [
    { id: 1, title: "Elite Horse", path: "/" },
    { id: 2, title: "Elite Property", path: "/elite-property" },
    { id: 3, title: "Place an ad", path: user_subscription ? "/place-add" : "/seller" },

  ]
  return (
    <header
      className={`${
        isHomePage ? "fixed" : "sticky bg-primary"
      } top-0 w-full section-padding-x py-4 flex items-center justify-between z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#222]" : ""
      }`}
    >
      {/* Logo */}
      <Link to="/">
        <img src={Logo} alt="ELITE" className="h-8 sm:h-10 md:h-12 lg:h-auto" />
      </Link>

      {/* Desktop Nav Links */}
      <nav className="md:flex items-center gap-10 hidden">
        {navlinks.map((item) => (
          <Link
            to={item.path}
            key={item.id}
            className={`${
              isActive(item.path)
                ? "lg:border-b-[3px] md:border-b-[2px] border-[#FEFEFE]"
                : ""
            } text-white lg:text-lg font-normal h-[32px]`}
          >
            {item.title}
          </Link>
        ))}
      </nav>

      {/* Right side (Saved + Login) */}
      <div className="flex items-center gap-2 sm:gap-6">
        <Link to="#" className="hidden xs:flex items-center gap-2">
          <span>
            <Favourite />
          </span>
          <Title18 className="text-white">Saved</Title18>
        </Link>
        <Button
          path={`/signin`}
          className="hidden xs:block lg:px-[60px] px-5 bg-primary"
          name="Log In"
        />

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Sidebar Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-primary flex flex-col items-start p-6 gap-8 transition-transform duration-300 z-50 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        } md:hidden`}
      >
        {/* Close Icon inside Sidebar */}
        <button
          className="text-white self-end mb-4"
          onClick={() => setMenuOpen(false)}
        >
          <X size={28} />
        </button>

        {navlinks.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            onClick={() => setMenuOpen(false)}
            className="text-white text-lg font-medium w-full"
          >
            {item.title}
          </Link>
        ))}

        <Link
          to="#"
          className="xs:flex hidden items-center gap-2 text-white w-full"
          onClick={() => setMenuOpen(false)}
        >
          <Favourite />
          <Title18 className="text-white">Saved</Title18>
        </Link>

        <Button
          path={"/signin"}
          className="hidden xs:block px-5 "
          name="Log In"
        />
      </div>

      {/* Dark Overlay when sidebar open */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        />
      )}
    </header>
  );
};

export default Navbar;
