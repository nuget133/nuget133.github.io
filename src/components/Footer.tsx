import { Instagram, Youtube, Facebook, Linkedin, Heart } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/miklosjuraj/", label: "Instagram" },
    { icon: () => (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
      </svg>
    ), href: "https://www.tiktok.com/@miklosjuraj", label: "TikTok" },
    { icon: Youtube, href: "https://www.youtube.com/@miklosjuraj", label: "YouTube" },
    { icon: Facebook, href: "https://www.facebook.com/profile.php?id=100013650974451", label: "Facebook" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/martinconnections/", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-dark py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="border-t border-cream/20 pt-16">
          <h2 className="font-bebas text-cream text-center text-[clamp(3rem,12vw,10rem)] leading-[0.9] tracking-tight mb-16">
            JURAJ MIKLOŠ
          </h2>
        </div>
        
        <div className="border-t border-cream/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-cream/50 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by Martin Cibulka
          </p>
          
          <div className="flex gap-6">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                aria-label={social.label}
                className="social-icon-footer"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
