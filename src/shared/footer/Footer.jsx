import footerLogo from "../../assets/images/footerLogo.png";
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
      width: "w-32 md:w-40"
    },
    newsletter: {
      title: "Join our newsletter",
      description: "Stay updated with the latest tax tips and platform updates",
      placeholder: "Email address"
    },
    sections: [
      {
        title: "Quick Links",
        links: [
          { text: "Services", href: "/services" },
          { text: "Browse Horse", href: "/horses" },
          { text: "Advertising", href: "/advertising" },
          { text: "Contact Us", href: "/contact" },
          { text: "FAQs", href: "/faqs" }
        ]
      },
      {
        title: "Resources",
        links: [
          { text: "Privacy Policy", href: "/privacy" },
          { text: "Terms of Service", href: "/terms" },
          { text: "Help Center", href: "/help" },
          { text: "FAQ", href: "/faq" }
        ]
      },
      {
        title: "Connect",
        contact: [
          { text: "support@Elite.com", href: "mailto:support@Elite.com" },
          { text: "1-800-XXX-XXXX", href: "tel:1800XXXXXXX" },
          { text: "123 Main St, Suite 101, City, State, ZIP", href: "#" }
        ],
        social: [
          { icon: <FaFacebookF />, href: "#" },
          { icon: <FaLinkedinIn />, href: "#" },
          { icon: <BsTwitterX />, href: "#" },
          { icon: <FaInstagram />, href: "#" },
          { icon: <RiAndroidLine />, href: "#" }
        ]
      }
    ],
    copyright: "© 2025 Elite 360. All rights reserved."
  };

  return (
    <footer className="section-padding-x bg-[#F5F5F5] pt-24 pb-8">
      <div className="text-[#E2E2E2] flex flex-col lg:flex-row justify-between gap-8 md:gap-12">
        {/* Left Section */}
        <div className="space-y-[30px]">
          <img 
            src={footerData.logo.src} 
            alt={footerData.logo.alt} 
            className={footerData.logo.width} 
          />
          <Title24>{footerData.newsletter.title}</Title24>
          <Title18 className="max-w-[390px] w-full">
            {footerData.newsletter.description}
          </Title18>
          <div className="flex items-center gap-4">
            <input
              className="p-5 text-black rounded-full border border-[#6B6B6B]"
              type="email"
              placeholder={footerData.newsletter.placeholder}
            />
            <Button
              icon={<Arrow />}
              className="bg-primary !gap-0 !p-2.5 !rounded-full flex items-center justify-center hover:rotate-45 transition-all duration-300"
            />
          </div>
        </div>

        {/* Dynamic Sections */}
        {footerData.sections.map((section, index) => (
          <div key={index}>
            <h2 className="text-2xl text-primary font-semibold border-b border-gray-500 pb-2">
              {section.title}
            </h2>
            
            {/* Links */}
            {section.links && (
              <ul className="mt-4 space-y-1 text-[#6B6B6B] text-lg">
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
              <ul className="mt-4 space-y-1 text-[#6B6B6B] text-lg">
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
      <div className="border-t border-[#6B6B6B] mt-8 md:mt-16 py-6 text-center text-[#6B6B6B] text-lg">
        {footerData.copyright}
      </div>
    </footer>
  );
};

export default Footer;