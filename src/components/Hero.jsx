import React from "react";

import Button from "@mui/material/Button";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl text-center">
        {/* Availability */}
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
          <span className="h-2 w-2 rounded-full bg-green-400" />
          Open to opportunities
        </span>

        {/* Heading */}
        <h1 className="mt-6 text-5xl font-bold tracking-tight text-white md:text-7xl">
          Hi, I'm{" "}
          <span className="text-gray-400">
            Yash Ghode
          </span>
        </h1>

        {/* Role */}
        <h2 className="mt-4 text-2xl font-semibold text-gray-300 md:text-3xl">
          Full-Stack Developer
          <span className="text-gray-500"> · </span>
          MERN Stack
        </h2>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
          Software Engineering student focused on building responsive,
          scalable web applications and RESTful APIs using React,
          Node.js, Express.js, and MongoDB.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button
            type="button"
            variant="contained"
            href="#projects"
            sx={{
              backgroundColor: "#ffffff",
              color: "#111111",
              padding: "10px 24px",
              borderRadius: "10px",
              textTransform: "none",
              fontSize: "15px",
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#e5e5e5",
                boxShadow: "none",
              },
            }}
          >
            View Projects
          </Button>

          <Button
            type="button"
            component="a"
            href="/Yash_Ghode_Resume.pdf"
            download
            variant="outlined"
            sx={{
              color: "#ffffff",
              borderColor: "rgba(255,255,255,0.2)",
              padding: "10px 24px",
              borderRadius: "10px",
              textTransform: "none",
              fontSize: "15px",
              fontWeight: 600,
              "&:hover": {
                borderColor: "rgba(255,255,255,0.5)",
                backgroundColor: "rgba(255,255,255,0.05)",
              },
            }}
          >
            Download Resume
          </Button>
        </div>

        {/* Social Links */}
        <div className="mt-8 flex justify-center gap-5">
          <a
            href="https://github.com/yashghode11"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Yash Ghode on GitHub"
            className="text-gray-400 transition-colors duration-200 hover:text-white"
          >
            <GitHubIcon />
          </a>

          <a
            href="https://www.linkedin.com/in/yash-ghode-a1854b24/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Yash Ghode on LinkedIn"
            className="text-gray-400 transition-colors duration-200 hover:text-white"
          >
            <LinkedInIcon />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;