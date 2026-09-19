import React, { useState } from "react";
import Button from "@mui/material/Button";

import wander1 from "../assets/wander1.png";
import wander2 from "../assets/wander2.png";
import wander3 from "../assets/wander3.png";
import wander4 from "../assets/wander4.png";
import wanderVideo from "../assets/wanderVideo.mp4";

import zerodha1 from "../assets/zerodha1.png";
import zerodha2 from "../assets/zerodha2.png";
import zerodha3 from "../assets/zerodha3.png";
import zerodha4 from "../assets/zerodha4.png";
import zerodha5 from "../assets/zerodha5.png";

const Projects = () => {
  const [expandedProject, setExpandedProject] = useState(null);

  const toggleProject = (project) => {
    setExpandedProject((current) =>
      current === project ? null : project
    );
  };

  return (
    <section
      id="projects"
      className="relative scroll-mt-32 overflow-hidden px-6 py-32"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* =========================
            PROJECTS INTRO
        ========================== */}

        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h3 className="text-sm font-medium tracking-widest text-gray-500">
              03 / THINGS I'VE BUILT
            </h3>
          </div>

          <div className="min-w-0">
            <p className="max-w-2xl text-4xl font-medium leading-tight text-white md:text-5xl">
              I learn by building.
              <br />
              These are a few things
              <br />
              I've worked on.
            </p>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-400">
              Projects where I went beyond just writing UI — working
              with APIs, databases, authentication, and the parts that
              make an application actually work.
            </p>
          </div>
        </div>

        {/* =========================================================
            PROJECT 01 — WANDERLUST
        ========================================================== */}

        <div className="mt-32">
          {/* PROJECT HEADER */}

          <div className="flex items-end justify-between border-b border-white/10 pb-5">
            <div>
              <p className="text-sm tracking-widest text-gray-500">
                01
              </p>

              <h2 className="mt-3 text-4xl font-medium text-white md:text-6xl">
                Wanderlust
              </h2>
            </div>

            <p className="hidden text-sm text-gray-500 md:block">
              Full-stack travel platform
            </p>
          </div>

          {/* MAIN PROJECT IMAGE */}

          <img
            src={wander1}
            alt="Wanderlust travel platform"
            loading="lazy"
            decoding="async"
            className="mt-10 w-full border border-white/10 object-cover md:w-[92%]"
          />

          {/* PROJECT MEMO */}

          <div className="mt-10 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
            <div className="min-w-0">
              <p className="max-w-2xl text-2xl font-medium leading-tight text-white md:text-3xl">
                A full-stack travel platform where users can explore
                stays, view detailed listings, and manage their own
                properties.
              </p>
            </div>

            <div className="min-w-0">
              <p className="text-sm font-medium tracking-widest text-gray-500">
                BUILT WITH
              </p>

              <p className="mt-4 text-sm leading-7 tracking-wide text-gray-400">
                React · Node.js · Express.js · MongoDB · REST APIs
              </p>
            </div>
          </div>

          {/* PROJECT ACTIONS */}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              variant="contained"
              href="https://hotel-rental-application.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                backgroundColor: "white",
                color: "black",
                px: 3,
                py: 1.3,
                textTransform: "none",
                fontSize: "0.9rem",
                fontWeight: 500,
                borderRadius: "8px",
                boxShadow: "none",
                "&:hover": {
                  backgroundColor: "#e5e5e5",
                  boxShadow: "none",
                },
              }}
            >
              View Live Project ↗
            </Button>

            <Button
              variant="outlined"
              href="https://github.com/yashghode11/Hotel-Rental-Application"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                borderColor: "rgba(255,255,255,0.25)",
                color: "white",
                px: 3,
                py: 1.3,
                textTransform: "none",
                fontSize: "0.9rem",
                fontWeight: 500,
                borderRadius: "8px",
                "&:hover": {
                  borderColor: "rgba(255,255,255,0.5)",
                  backgroundColor: "rgba(255,255,255,0.04)",
                },
              }}
            >
              Source Code ↗
            </Button>

            <button
              type="button"
              onClick={() => toggleProject("wanderlust")}
              className="ml-auto text-sm font-medium tracking-wide text-gray-400 transition-colors hover:text-white"
            >
              {expandedProject === "wanderlust"
                ? "− HIDE DETAILS"
                : "+ DETAILS"}
            </button>
          </div>

          {/* =====================================================
              WANDERLUST — FULL CASE STUDY
          ====================================================== */}

          {expandedProject === "wanderlust" && (
            <div>
              {/* IDEA + BUILD */}

              <div className="mt-20 grid gap-12 md:grid-cols-2">
                <div className="min-w-0">
                  <h3 className="text-sm font-medium tracking-widest text-gray-500">
                    THE IDEA
                  </h3>

                  <p className="mt-5 max-w-lg text-lg leading-8 text-gray-300">
                    I wanted to build a travel platform that felt
                    closer to a real-world application than a simple
                    collection of frontend pages.
                  </p>

                  <p className="mt-5 max-w-lg text-lg leading-8 text-gray-400">
                    Wanderlust lets users explore stays, view detailed
                    listings, create their own properties, and interact
                    with reviews and location-based information.
                  </p>
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-medium tracking-widest text-gray-500">
                    THE BUILD
                  </h3>

                  <p className="mt-5 max-w-lg text-lg leading-8 text-gray-300">
                    I built the application around a MERN stack with
                    REST APIs connecting the frontend to the backend
                    and MongoDB.
                  </p>

                  <p className="mt-5 max-w-lg text-lg leading-8 text-gray-400">
                    The project includes authentication and
                    authorization, CRUD-based listing management,
                    Cloudinary image uploads, reviews, and map
                    integration.
                  </p>
                </div>
              </div>

              {/* LISTINGS */}

              <div className="mt-28 border-t border-white/10 pt-16">
                <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
                  <div className="min-w-0">
                    <p className="text-sm font-medium tracking-widest text-gray-500">
                      LISTINGS, BUILT TO BE MANAGED
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="max-w-xl text-2xl font-medium leading-tight text-white md:text-3xl">
                      Users don't just browse stays. They can create
                      and manage their own listings after publishing.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm tracking-wider text-gray-500">
                      <span>CREATE</span>
                      <span>EDIT</span>
                      <span>DELETE</span>
                    </div>
                  </div>
                </div>

                <div className="mt-12 ml-auto md:w-[78%]">
                  <img
                    src={wander2}
                    alt="Wanderlust listing management"
                    loading="lazy"
                    decoding="async"
                    className="w-full border border-white/10 object-cover"
                  />
                </div>
              </div>

              {/* LOCATION */}

              <div className="mt-32 border-t border-white/10 pt-16">
                <div className="grid gap-10 md:grid-cols-[1fr_0.8fr]">
                  <div className="min-w-0">
                    <h3 className="text-sm font-medium tracking-widest text-gray-500">
                      LOCATION
                    </h3>

                    <p className="mt-5 max-w-md text-lg leading-8 text-gray-400">
                      Listings are connected with location-based
                      information, giving users a clearer sense of
                      where their stay is located.
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-2xl font-medium leading-tight text-white md:text-3xl">
                      Where you'll be.
                    </p>
                  </div>
                </div>

                <img
                  src={wander3}
                  alt="Wanderlust location map"
                  loading="lazy"
                  decoding="async"
                  className="mt-10 w-full border border-white/10 object-cover md:w-[82%]"
                />
              </div>

              {/* CREATE LISTING */}

              <div className="mt-32 grid gap-12 border-t border-white/10 pt-16 md:grid-cols-[1.2fr_0.8fr]">
                <div className="min-w-0">
                  <h3 className="text-sm font-medium tracking-widest text-gray-500">
                    CREATING A LISTING
                  </h3>

                  <p className="mt-5 max-w-lg text-lg leading-8 text-gray-400">
                    Creating a listing is handled through a dedicated
                    form where users can add property details, pricing,
                    location, and images.
                  </p>
                </div>

                <div className="min-w-0">
                  <img
                    src={wander4}
                    alt="Wanderlust create listing form"
                    loading="lazy"
                    decoding="async"
                    className="w-full border border-white/10 object-cover"
                  />
                </div>
              </div>

              {/* QUICK LOOK */}

              <div className="mt-32 border-t border-white/10 pt-16">
                <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
                  <div>
                    <p className="text-sm font-medium tracking-widest text-gray-500">
                      A QUICK LOOK
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="max-w-xl text-2xl font-medium leading-tight text-white md:text-3xl">
                      A closer look at Wanderlust in use.
                    </p>

                    <p className="mt-5 max-w-lg text-lg leading-8 text-gray-400">
                      A short walkthrough of the application, moving
                      through different parts of the platform and the
                      experience I built.
                    </p>
                  </div>
                </div>

                <div className="mt-12 ml-auto md:w-[88%]">
                  <video
                    src={wanderVideo}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="none"
                    className="w-full border border-white/10 object-cover"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* =========================================================
            PROJECT 02 — ZERODHA CLONE
        ========================================================== */}

        <div className="mt-40">
          {/* PROJECT HEADER */}

          <div className="flex items-end justify-between border-b border-white/10 pb-5">
            <div>
              <p className="text-sm tracking-widest text-gray-500">
                02
              </p>

              <h2 className="mt-3 text-4xl font-medium text-white md:text-6xl">
                Zerodha Clone
              </h2>
            </div>

            <p className="hidden text-sm text-gray-500 md:block">
              Full-stack trading platform
            </p>
          </div>

          {/* MAIN PROJECT IMAGE */}

          <img
            src={zerodha1}
            alt="Zerodha trading dashboard"
            loading="lazy"
            decoding="async"
            className="mt-10 w-full border border-white/10 object-cover"
          />

          {/* PROJECT MEMO */}

          <div className="mt-10 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
            <div className="min-w-0">
              <p className="max-w-2xl text-2xl font-medium leading-tight text-white md:text-3xl">
                A full-stack trading platform clone focused on recreating
                the experience of a modern brokerage application across
                its public website and authenticated dashboard.
              </p>
            </div>

            <div className="min-w-0">
              <p className="text-sm font-medium tracking-widest text-gray-500">
                BUILT WITH
              </p>

              <p className="mt-4 text-sm leading-7 tracking-wide text-gray-400">
                React · Node.js · Express.js · MongoDB
              </p>
            </div>
          </div>

          {/* PROJECT ACTIONS */}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              variant="contained"
              href="https://zerodha-frontend-3c7j.onrender.com"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                backgroundColor: "white",
                color: "black",
                px: 3,
                py: 1.3,
                textTransform: "none",
                fontSize: "0.9rem",
                fontWeight: 500,
                borderRadius: "8px",
                boxShadow: "none",
                "&:hover": {
                  backgroundColor: "#e5e5e5",
                  boxShadow: "none",
                },
              }}
            >
              View Live Project ↗
            </Button>

            <Button
              variant="outlined"
              href="https://github.com/yashghode11/zerodha-clone"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                borderColor: "rgba(255,255,255,0.25)",
                color: "white",
                px: 3,
                py: 1.3,
                textTransform: "none",
                fontSize: "0.9rem",
                fontWeight: 500,
                borderRadius: "8px",
                "&:hover": {
                  borderColor: "rgba(255,255,255,0.5)",
                  backgroundColor: "rgba(255,255,255,0.04)",
                },
              }}
            >
              Source Code ↗
            </Button>

            <button
              type="button"
              onClick={() => toggleProject("zerodha")}
              className="ml-auto text-sm font-medium tracking-wide text-gray-400 transition-colors hover:text-white"
            >
              {expandedProject === "zerodha"
                ? "− HIDE DETAILS"
                : "+ DETAILS"}
            </button>
          </div>

          {/* =====================================================
              ZERODHA — FULL CASE STUDY
          ====================================================== */}

          {expandedProject === "zerodha" && (
            <div>
              {/* THE BUILD */}

              <div className="mt-20 grid gap-12 md:grid-cols-2">
                <div className="min-w-0">
                  <h3 className="text-sm font-medium tracking-widest text-gray-500">
                    THE BUILD
                  </h3>

                  <p className="mt-5 max-w-lg text-lg leading-8 text-gray-300">
                    I wanted to go beyond recreating a trading interface
                    and understand how a larger application could be
                    separated into different frontend, dashboard, and
                    backend responsibilities.
                  </p>

                  <p className="mt-5 max-w-lg text-lg leading-8 text-gray-400">
                    The project combines an authenticated trading dashboard
                    with a public-facing website, giving the application
                    different experiences for different parts of the user
                    journey.
                  </p>
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-medium tracking-widest text-gray-500">
                    ARCHITECTURE
                  </h3>

                  <div className="mt-6 space-y-5">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="text-sm text-white">
                        FRONTEND
                      </span>

                      <span className="text-sm text-gray-500">
                        Public experience
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="text-sm text-white">
                        DASHBOARD
                      </span>

                      <span className="text-sm text-gray-500">
                        Trading interface
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="text-sm text-white">
                        BACKEND
                      </span>

                      <span className="text-sm text-gray-500">
                        APIs & data
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="text-sm text-white">
                        DATABASE
                      </span>

                      <span className="text-sm text-gray-500">
                        MongoDB
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* TRADING EXPERIENCE */}

              <div className="mt-28 border-t border-white/10 pt-16">
                <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
                  <div>
                    <p className="text-sm font-medium tracking-widest text-gray-500">
                      THE TRADING EXPERIENCE
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="max-w-xl text-2xl font-medium leading-tight text-white md:text-3xl">
                      A dashboard built around the information
                      a trader needs at a glance.
                    </p>

                    <p className="mt-5 max-w-lg text-lg leading-8 text-gray-400">
                      The dashboard brings together market watch,
                      account information, equity details, and the
                      main sections of the trading application.
                    </p>
                  </div>
                </div>

                <div className="mt-12">
                  <img
                    src={zerodha1}
                    alt="Zerodha trading dashboard"
                    loading="lazy"
                    decoding="async"
                    className="w-full border border-white/10 object-cover"
                  />
                </div>
              </div>

              {/* HOLDINGS */}

              <div className="mt-32 border-t border-white/10 pt-16">
                <div className="grid gap-10 md:grid-cols-[1fr_0.8fr]">
                  <div className="min-w-0">
                    <h3 className="text-sm font-medium tracking-widest text-gray-500">
                      HOLDINGS
                    </h3>

                    <p className="mt-5 max-w-md text-lg leading-8 text-gray-400">
                      The holdings view organizes portfolio information
                      into a readable table, with data connected through
                      the application's backend and MongoDB.
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-2xl font-medium leading-tight text-white md:text-3xl">
                      Portfolio data, organized clearly.
                    </p>
                  </div>
                </div>

                <img
                  src={zerodha2}
                  alt="Zerodha holdings dashboard"
                  loading="lazy"
                  decoding="async"
                  className="mt-10 ml-auto w-full border border-white/10 object-cover md:w-[88%]"
                />

                <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm tracking-wider text-gray-500">
                  <span>QUANTITY</span>
                  <span>AVG. COST</span>
                  <span>LTP</span>
                  <span>CURRENT VALUE</span>
                  <span>P&amp;L</span>
                  <span>NET CHANGE</span>
                </div>
              </div>

              {/* FUNDS */}

              <div className="mt-32 border-t border-white/10 pt-16">
                <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
                  <div>
                    <p className="text-sm font-medium tracking-widest text-gray-500">
                      FUNDS
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="max-w-xl text-2xl font-medium leading-tight text-white md:text-3xl">
                      Account and margin information without
                      overwhelming the interface.
                    </p>

                    <p className="mt-5 max-w-lg text-lg leading-8 text-gray-400">
                      The funds section brings together available
                      margin, used margin, available cash, and
                      account balance information.
                    </p>
                  </div>
                </div>

                <img
                  src={zerodha3}
                  alt="Zerodha funds dashboard"
                  loading="lazy"
                  decoding="async"
                  className="mt-12 w-full border border-white/10 object-cover md:w-[86%]"
                />
              </div>

              {/* BEYOND THE DASHBOARD */}

              <div className="mt-32 border-t border-white/10 pt-16">
                <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
                  <div>
                    <p className="text-sm font-medium tracking-widest text-gray-500">
                      BEYOND THE DASHBOARD
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="max-w-xl text-2xl font-medium leading-tight text-white md:text-3xl">
                      The project extends beyond the
                      authenticated trading experience.
                    </p>

                    <p className="mt-5 max-w-lg text-lg leading-8 text-gray-400">
                      Alongside the trading dashboard, I also recreated
                      the public-facing side of the platform and its
                      support experience.
                    </p>
                  </div>
                </div>

                {/* PUBLIC WEBSITE */}

                <div className="mt-14 grid gap-10 md:grid-cols-[0.75fr_1.25fr]">
                  <div className="min-w-0">
                    <p className="text-sm font-medium tracking-widest text-gray-500">
                      PUBLIC WEBSITE
                    </p>

                    <p className="mt-5 max-w-md text-lg leading-8 text-gray-400">
                      A public-facing experience with navigation,
                      product information, pricing, and account
                      entry points.
                    </p>
                  </div>

                  <div className="min-w-0">
                    <img
                      src={zerodha4}
                      alt="Zerodha public website"
                      loading="lazy"
                      decoding="async"
                      className="w-full border border-white/10 object-cover"
                    />
                  </div>
                </div>

                {/* SUPPORT */}

                <div className="mt-20 grid gap-10 md:grid-cols-[1.25fr_0.75fr]">
                  <div className="min-w-0">
                    <img
                      src={zerodha5}
                      alt="Zerodha support portal"
                      loading="lazy"
                      decoding="async"
                      className="w-full border border-white/10 object-cover"
                    />
                  </div>

                  <div className="min-w-0 md:pt-8">
                    <p className="text-sm font-medium tracking-widest text-gray-500">
                      SUPPORT PORTAL
                    </p>

                    <p className="mt-5 max-w-md text-lg leading-8 text-gray-400">
                      A support-focused interface with search,
                      help topics, and featured resources.
                    </p>
                  </div>
                </div>
              </div>

              {/* AUTHENTICATION */}

              <div className="mt-32 border-t border-white/10 pt-16">
                <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
                  <div>
                    <p className="text-sm font-medium tracking-widest text-gray-500">
                      AUTHENTICATION
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="max-w-xl text-2xl font-medium leading-tight text-white md:text-3xl">
                      The application includes an authenticated
                      user experience for the trading dashboard.
                    </p>

                    <p className="mt-5 max-w-lg text-lg leading-8 text-gray-400">
                      Authentication separates the public-facing
                      experience from the dashboard side of the
                      application and provides the foundation for
                      user-specific data.
                    </p>
                  </div>
                </div>
              </div>

              {/* WHAT I LEARNED */}

              <div className="mt-32 border-t border-white/10 pt-16">
                <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
                  <div>
                    <p className="text-sm font-medium tracking-widest text-gray-500">
                      WHAT I LEARNED
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="max-w-xl text-2xl font-medium leading-tight text-white md:text-3xl">
                      Building a larger application taught me
                      to think beyond individual components.
                    </p>

                    <p className="mt-6 max-w-lg text-lg leading-8 text-gray-400">
                      Working with separate frontend, dashboard,
                      and backend applications gave me a better
                      understanding of application structure,
                      authentication, API communication, and
                      working with persistent data.
                    </p>
                  </div>
                </div>
              </div>

              {/* CASE STUDY TECH STACK */}

              <div className="mt-24 border-t border-white/10 pt-12">
                <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="text-sm font-medium tracking-widest text-gray-500">
                      BUILT WITH
                    </p>

                    <div className="mt-5 flex max-w-xl flex-wrap gap-x-6 gap-y-3 text-sm tracking-wide text-gray-400">
                      <span>REACT</span>
                      <span>NODE.JS</span>
                      <span>EXPRESS</span>
                      <span>MONGODB</span>
                      <span>REST APIs</span>
                      <span>AUTHENTICATION</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;