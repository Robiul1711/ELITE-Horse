import { useEffect, useState } from "react";
import Logo from "@/assets/images/logo.png";
import Button from "@/components/common/Button";
import Favourite from "@/components/common/icons/Favourite";
import { Title18 } from "@/components/common/Title";
import { Link, NavLink, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navlinks = [
    { id: 1, title: "Elite Horse", path: "/" },
    { id: 2, title: "Elite Property", path: "/elite-property" },
    { id: 3, title: "Place an ad", path: "/place-add" },
  ];
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";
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
        {navlinks.map((item, index) => (
          <NavLink
            to={item?.path}
            key={index}
            className={({ isActive }) =>
              `${
                isActive ? "border-b-[3px] border-[#FEFEFE]" : ""
              } text-white text-lg font-normal h-[32px]`
            }
          >
            {item?.title}
          </NavLink>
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
