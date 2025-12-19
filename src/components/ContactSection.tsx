import { Mail, Instagram, Youtube, Facebook, Linkedin } from "lucide-react";

const ContactSection = () => {
  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/miklosjuraj/", label: "Instagram" },
    { icon: () => (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
      </svg>
    ), href: "https://www.tiktok.com/@miklosjuraj", label: "TikTok" },
    { icon: Youtube, href: "https://www.youtube.com/@miklosjuraj", label: "YouTube" },
    { icon: Facebook, href: "https://www.facebook.com/profile.php?id=100013650974451", label: "Facebook" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/martinconnections/", label: "LinkedIn" },
  ];

  return (
    <section id="kontakt" className="bg-olive py-20 md:py-32">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <h2 className="font-bebas text-dark text-4xl md:text-6xl mb-8">KONTAKT</h2>
        
        <a 
          href="mailto:jurajmiklossm@gmail.com" 
          className="inline-flex items-center gap-3 text-dark text-xl md:text-2xl mb-12 hover:opacity-70 transition-opacity"
        >
          <Mail className="w-6 h-6" />
          jurajmiklossm@gmail.com
        </a>
        
        <div className="flex gap-4 flex-wrap">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              aria-label={social.label}
              className="social-icon text-dark"
            >
              <social.icon className="w-6 h-6" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
