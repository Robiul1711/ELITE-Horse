import footerLogo from "../../assets/images/footer.png";
import { Title18, Title24 } from "@/components/common/Title";
import Button from "@/components/common/Button";
import Arrow from "@/components/common/icons/Arrow";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { RiAndroidLine } from "react-icons/ri";
import { Link } from "react-router-dom";

const Footer = () => {
  // Footer data structure
  const footerData = {
    logo: {
      src: footerLogo,
      alt: "Company Logo",
      width: "",
    },
    newsletter: {
      title: "Join our newsletter",
      description: "Stay updated with the latest tax tips and platform updates",
      placeholder: "Email address",
    },
    sections: [
      {
        title: "Quick Links",
        links: [
          { text: "Elite Horse", href: "#" },
          { text: "Elite Property", href: "/#" },
          { text: "Place an ad", href: "/#" },
        ],
      },
      {
        title: "Resources",
        links: [
          { text: "Privacy Policy", href: "/privacy" },
          { text: "Terms of Service", href: "/terms" },
          { text: "Help Center", href: "/help" },
          { text: "FAQ", href: "/faq" },
        ],
      },
      {
        title: "Connect",
        contact: [
          { text: "support@Elite.com", href: "mailto:support@Elite.com" },
          { text: "1-800-XXX-XXXX", href: "tel:1800XXXXXXX" },
          { text: "123 Main St, Suite 101, City, State, ZIP", href: "#" },
        ],
        social: [
          { icon: <FaFacebookF />, href: "#" },

          { icon: <FaInstagram />, href: "#" },
        ],
      },
    ],
    copyright: "© 2025 Elite Horse Market. All rights reserved.",
  };

  return (
    <footer className="section-padding-x bg-[#F5F5F5] pt-10 lg:pt-24 ">
      <div className="text-[#E2E2E2] flex flex-col lg:flex-row justify-between gap-8 lg:gap-12">
        {/* Left Section */}
        <div className="md:space-y-[30px] space-y-5">
          <div className="  object-cover ">
            <img
              src={footerData.logo.src}
              alt={footerData.logo.alt}
              className={`  h-8 sm:h-10 md:h-12 lg:h-16`}
            />
          </div>
          <div className="  flex flex-col gap-4 lg:gap-6">
            <Title24>{footerData.newsletter.title}</Title24>
            <Title18 className="max-w-[390px] w-full">
              {footerData.newsletter.description}
            </Title18>
            <div className="flex items-center gap-4">
              <input
                className="p-2 sm:p-2.5   text-black rounded-full border border-[#6B6B6B]"
                type="email"
                placeholder={footerData.newsletter.placeholder}
              />
              <Button
                icon={<Arrow />}
                className="bg-primary !gap-0 !p-1.5 !md:p-2.5 !rounded-full flex items-center justify-center hover:rotate-45 transition-all duration-300"
              />
            </div>
          </div>
        </div>

        {/* Dynamic Sections */}
        {footerData.sections.map((section, index) => (
          <div key={index}>
            <h2 className=" sm:text-xl lg:text-2xl text-primary font-semibold border-b border-gray-500 pb-2">
              {section.title}
            </h2>

            {/* Links */}
            {section.links && (
              <ul className="mt-4 space-y-1 text-[#6B6B6B] text-sm sm:text-base md:text-lg">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="hover:text-[#383636] cursor-pointer transition block"
                    >
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {/* Contact Info */}
            {section.contact && (
              <ul className="mt-4 space-y-1 text-[#6B6B6B] text-sm sm:text-base md:text-lg">
                {section.contact.map((contact, contactIndex) => (
                  <li key={contactIndex}>
                    <Link
                      href={contact.href}
                      className="hover:text-[#383636] cursor-pointer transition block"
                    >
                      {contact.text}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {/* Social Icons */}
            {section.social && (
              <div className="flex space-x-4 mt-4">
                {section.social.map((social, socialIndex) => (
                  <Link
                    key={socialIndex}
                    href={social.href}
                    className="p-2 text-black rounded-full cursor-pointer border hover:bg-black duration-300 hover:text-white"
                  >
                    {social.icon}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom Text */}
      <div className="border-t border-[#6B6B6B] mt-4 sm:mt-8 md:mt-16 py-4 text-center text-[#6B6B6B] text-sm sm:text-base md:text-lg">
        {footerData.copyright}
      </div>
    </footer>
  );
};

export default Footer;
