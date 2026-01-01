import { LogoWhite } from "../assets";

const Footer = () => (
  <footer className="bg-primary py-12">
    
    <div className="container mx-auto text-white flex items-center gap-5 sm:justify-between flex-col sm:flex-row">
      <a href="/">
        <img src={LogoWhite} alt="Hotel Logo" className="h-10" />
      </a>

      <div className="flex flex-col items-center">
        <p>
          Copyright &copy; {new Date().getFullYear()}, Elijah Malay. All Rights Reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
