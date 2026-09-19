import React, { useState } from "react";
import yash from "../assets/yash.jpg";

import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Education", href: "#education" },
    { name: "Journey", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <nav className="fixed left-3 right-3 top-4 z-50">
      <div
        className="
          mx-auto flex h-[68px] max-w-7xl items-center justify-between
          rounded-2xl border border-white/10
          bg-[#151515]/85 px-4
          backdrop-blur-xl
          sm:px-5
        "
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-3"
        >
          <img
            src={yash}
            alt="Yash Ghode"
            className="
              h-10 w-10 shrink-0 rounded-full
              object-cover
              ring-1 ring-white/10
            "
          />

          <div className="hidden sm:block">
            <p className="text-sm font-medium tracking-[0.18em] text-white">
              YASH GHODE
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="
                group relative py-2
                text-[13px] font-medium
                tracking-wide text-gray-400
                transition-colors duration-200
                hover:text-white
              "
            >
              {link.name}

              <span
                className="
                  absolute bottom-0 left-0 h-px w-0
                  bg-white
                  transition-all duration-200
                  group-hover:w-full
                "
              />
            </a>
          ))}
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden">
          <IconButton
            aria-label="Open navigation menu"
            onClick={() => setOpen(true)}
            sx={{
              color: "#ffffff",
              padding: "8px",
            }}
          >
            <MenuIcon fontSize="small" />
          </IconButton>
        </div>
      </div>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={open}
        onClose={closeMenu}
        PaperProps={{
          sx: {
            backgroundColor: "#151515",
            color: "#ffffff",
            width: {
              xs: "82vw",
              sm: "360px",
            },
            borderLeft: "1px solid rgba(255,255,255,0.08)",
          },
        }}
      >
        <div className="flex h-full flex-col px-7 py-6">
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <div>
              <p className="text-xs tracking-[0.2em] text-gray-500">
                NAVIGATION
              </p>

              <p className="mt-1 text-sm font-medium tracking-wider text-white">
                YASH GHODE
              </p>
            </div>

            <IconButton
              aria-label="Close navigation menu"
              onClick={closeMenu}
              sx={{
                color: "#ffffff",
              }}
            >
              <CloseIcon />
            </IconButton>
          </div>

          {/* Drawer Links */}
          <div className="flex flex-col pt-8">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="
                  flex items-center justify-between
                  border-b border-white/10
                  py-5
                  text-lg font-medium
                  text-gray-300
                  transition-colors duration-200
                  hover:text-white
                "
              >
                <span>{link.name}</span>

                <span className="text-xs text-gray-600">
                  0{index + 1}
                </span>
              </a>
            ))}
          </div>

          {/* Drawer Footer */}
          <div className="mt-auto border-t border-white/10 pt-6">
            <p className="text-xs leading-5 text-gray-600">
              Full-Stack Developer
              <br />
              React · Node · MongoDB
            </p>
          </div>
        </div>
      </Drawer>
    </nav>
  );
};

export default Navbar;