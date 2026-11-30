import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { Mail } from "lucide-react";
import Logo from "../assets/logo1.png";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
 
  { label: "The Team", to: "/team" },
  { label: "Contact Us", to: "/contact" },
];

// const contactInfo = [
//   { label: "enactusfuto@facebook.com", href: "https://facebook.com/enactusfuto" },
//   { label: "futoenactus@gmail.com", href: "mailto:futoenactus@gmail.com" },
//   { label: "enactus.futo.org", href: "https://enactus.futo.org" },
//   { label: "enactusfuto.linkedin.com", href: "https://linkedin.com/company/enactusfuto" },
// ];

const socials = [
  {
    icon: FaFacebook,
    href: "https://web.facebook.com/enactus.futo.5",
    label: "Facebook",
  },
  {
    icon: FaLinkedin,
    href: "https://ng.linkedin.com/company/official-enactus-futo",
    label: "LinkedIn",
  },
  {
    icon: FaXTwitter,
    href: "https://x.com/Enactus_FUTO",
    label: "Twitter",
  },
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/official_enactusfuto/",
    label: "Instagram",
  },
  { icon: Mail, href: "mailto:futoenactus@gmail.com", label: "Gmail" },
];

const Footer = () => {
  return (
    <footer className="bg-[#17120e]   border-gray-200">
      <div className="w-full mx-auto px-6  lg:px-12 py-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div className="flex flex-col gap-4 ">
            <Link to="/" className="flex items-center w-35 h-20 gap-2 ">
              <img src={Logo} alt="Enactus Logo" />
            </Link>
            <p className="text-[#d9cfc0] text-sm  md:text-lg leading-relaxed max-w-xs  ">
              Empowering students to create positive change through
              entrepreneurial action.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:pl-10">
            <h4 className="text-[#F5A623] font-bold text-sm uppercase tracking-widest mb-4 md:text-lg">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2 px-2">
              {navLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-[#d9cfc0] text-sm md:text-lg  hover:text-[#F5A623] transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Icons */}

          <div className="text-[#1B1464] font-bold text-sm uppercase tracking-widest md:text-lg lg:pl-20">
            <p className="text-[#F5A623]">Follow Us</p>
            <div className="flex items-center gap-4 mt-4 ">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border-2 border-[#d9cfc0] flex items-center justify-center text-gray-500 hover:border-[#F5A623] hover:text-[#F5A623] transition-all duration-200"
                >
                  <Icon size={16} className="md:w-[30px] md:h-[30px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          {/* <div>
            <h4 className="text-[#1B1464] font-bold text-sm uppercase tracking-widest mb-4">
              Contact
            </h4>
            <ul className="flex flex-col gap-2">
              {contactInfo.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 text-sm hover:text-[#F5A623] transition-colors duration-200 break-all"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div> */}
        </div>

        {/* Divider */}
        <div className=" border-gray-200 pt-2">
          {/* Copyright */}
          <p className="text-center text-[#d9cfc0] text-sm md:text-md">
            © {new Date().getFullYear()} Enactus FUTO. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
