import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "@/assets/images/logo.png";
import Button from "@/components/common/Button";
import Favourite from "@/components/common/icons/Favourite";
import { Title18 } from "@/components/common/Title";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHomePage = pathname === "/";

  const navlinks = [
    { id: 1, title: "Elite Horse", path: "/" },
    { id: 2, title: "Elite Property", path: "/elite-property" },
    { id: 3, title: "Place an ad", path: "/place-add" },
  ];

  const isActive = (path) => {
    if (path === "/") {
      // Elite Horse: homepage or horse-related paths
      return pathname === "/" || pathname.startsWith("/elite-horse");
    } else if (path === "/elite-property") {
      // Elite Property or property search pages
      return pathname.startsWith("/elite-property");
    } else if (path === "/place-add") {
      // Place an ad or similar pages
      return pathname.startsWith("/place-add");
    }
    return false;
  };

  return (
    <header
      className={`${
        isHomePage ? "fixed" : "sticky bg-primary"
      } top-0 w-full px-[140px] py-4 flex items-center gap-6 justify-between z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#222]" : ""
      }`}
    >
      <Link to="/">
        <img src={Logo} alt="ELITE" />
      </Link>

      <nav className="flex items-center gap-10">
        {navlinks.map((item) => (
          <Link
            to={item.path}
            key={item.id}
            className={`${
              isActive(item.path) ? "border-b-[3px] border-[#FEFEFE]" : ""
            } text-white text-lg font-normal h-[32px]`}
          >
            {item.title}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-6">
        <Link to="#" className="flex items-center gap-2">
          <span>
            <Favourite />
          </span>
          <Title18 className="text-white">Saved</Title18>
        </Link>
        <Button className="px-[60px] bg-primary" name="Log In" />
      </div>
    </header>
  );
};

export default Navbar;
