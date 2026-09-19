import React from "react";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-white/10 px-6 py-16">
      <div className="mx-auto w-full max-w-6xl">

        {/* Main footer */}
        <div className="grid gap-12 md:grid-cols-[1fr_1fr]">

          {/* Identity */}
          <div>
            <a
  href="#home"
  className="text-xl font-medium tracking-widest text-white"
>
  YASH GHODE
</a>

<div className="mt-6 flex items-center gap-4">
  {/* WhatsApp */}
  <a
    href="https://wa.me/918999654191"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="WhatsApp"
    className="text-gray-500 transition-all duration-300 hover:-translate-y-1 hover:text-white"
  >
    <WhatsAppIcon fontSize="small" />
  </a>

  {/* Instagram */}
  <a
    href="https://www.instagram.com/yash.ghode11?stkn=Y2JhdGJyenk3MnU0"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
    className="text-gray-500 transition-all duration-300 hover:-translate-y-1 hover:text-white"
  >
    <InstagramIcon fontSize="small" />
  </a>

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/yash-ghode-a1854b24a/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    className="text-gray-500 transition-all duration-300 hover:-translate-y-1 hover:text-white"
  >
    <LinkedInIcon fontSize="small" />
  </a>

  {/* GitHub */}
  <a
    href="https://github.com/yashghode11"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
    className="text-gray-500 transition-all duration-300 hover:-translate-y-1 hover:text-white"
  >
    <GitHubIcon fontSize="small" />
  </a>
</div>

            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-500">
              Full-Stack Developer focused on building responsive,
              practical web applications and learning how things
              work beyond the interface.
            </p>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">

            <div>
              <p className="text-xs tracking-[0.2em] text-gray-600">
                NAVIGATE
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href="#about"
                  className="block text-sm text-gray-500 transition-colors hover:text-white"
                >
                  About
                </a>

                <a
                  href="#projects"
                  className="block text-sm text-gray-500 transition-colors hover:text-white"
                >
                  Projects
                </a>

                <a
                  href="#skills"
                  className="block text-sm text-gray-500 transition-colors hover:text-white"
                >
                  Skills
                </a>

                <a
                  href="#experience"
                  className="block text-sm text-gray-500 transition-colors hover:text-white"
                >
                  Journey
                </a>

                <a
                  href="#contact"
                  className="block text-sm text-gray-500 transition-colors hover:text-white"
                >
                  Contact
                </a>
              </div>
            </div>

            {/* Connect */}
            <div>
              <p className="text-xs tracking-[0.2em] text-gray-600">
                CONNECT
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href="https://github.com/yashghode11"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-white"
                >
                  GitHub
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>

                <a
                  href="https://www.linkedin.com/in/yash-ghode-a1854b24/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-white"
                >
                  LinkedIn
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>

                <a
                  href="/Yash_Ghode_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-white"
                >
                  Resume
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              </div>
            </div>

            {/* Back to top */}
            <div>
              <p className="text-xs tracking-[0.2em] text-gray-600">
                ELSEWHERE
              </p>

              <button
                onClick={scrollToTop}
                className="group mt-5 flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-white"
              >
                Back to top
                <span className="transition-transform duration-300 group-hover:-translate-y-1">
                  ↑
                </span>
              </button>
            </div>

          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs tracking-widest text-gray-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 YASH GHODE</p>

          <p>BUILT WITH REACT · VITE · TAILWIND</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;