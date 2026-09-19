import React from "react";

const journey = [
  {
    year: "2023",
    title: "Started with Java",
    description:
      "My starting point in programming. I focused on Java fundamentals, OOP, and problem solving.",
    tag: "FOUNDATIONS",
  },
  {
    year: "2024",
    title: "Moved into Web Development",
    description:
      "Started building for the web and learned JavaScript, React, HTML, CSS, and how interfaces come together.",
    tag: "THE WEB",
  },
  {
    year: "2025",
    title: "Started Building Full-Stack",
    description:
      "Moved beyond the frontend into Node.js, Express, MongoDB, and REST APIs to build complete applications.",
    tag: "FULL-STACK",
  },
  {
    year: "NOW",
    title: "Looking for my First Opportunity",
    description:
      "Ready to bring what I've learned into a real engineering environment, contribute to a team, and keep learning.",
    tag: "NEXT",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative scroll-mt-32 overflow-hidden px-6 py-32"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Header */}

        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h3 className="text-sm font-medium tracking-widest text-gray-500">
              06 / THE JOURNEY
            </h3>
          </div>

          <div className="min-w-0">
            <h2 className="max-w-2xl text-4xl font-medium leading-tight tracking-tight text-white md:text-5xl">
              Building my way into
              <br />
              software engineering.
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-400">
              No shortcuts, just a lot of building, breaking things,
              learning, and starting again.
            </p>
          </div>
        </div>

        {/* Journey */}

        <div className="relative mt-24">
          {/* Vertical line */}

          <div
            aria-hidden="true"
            className="absolute left-[72px] top-0 hidden h-full w-px bg-white/10 md:block"
          />

          <div className="space-y-16">
            {journey.map((item, index) => (
              <div
                key={`${item.year}-${item.title}`}
                className="relative grid gap-8 md:grid-cols-[120px_minmax(0,1fr)]"
              >
                {/* Year */}

                <div className="relative z-10">
                  <p
                    className={`text-sm font-medium tracking-widest ${
                      index === journey.length - 1
                        ? "text-white"
                        : "text-gray-500"
                    }`}
                  >
                    {item.year}
                  </p>

                  {/* Timeline dot */}

                  <div
                    aria-hidden="true"
                    className={`absolute left-[68px] top-1 hidden h-2 w-2 rounded-full md:block ${
                      index === journey.length - 1
                        ? "bg-white"
                        : "bg-gray-600"
                    }`}
                  />
                </div>

                {/* Content */}

                <div className="min-w-0 border-b border-white/10 pb-12">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h4 className="text-3xl font-medium tracking-tight text-white md:text-4xl">
                        {item.title}
                      </h4>

                      <p className="mt-4 max-w-2xl text-base leading-7 text-gray-400 md:text-lg">
                        {item.description}
                      </p>
                    </div>

                    <span className="w-fit shrink-0 text-xs tracking-[0.2em] text-gray-600">
                      {item.tag}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}

        <div className="mt-24 border-y border-white/10 py-10">
          <div className="flex flex-wrap justify-center gap-12 text-center sm:gap-32">
            <div>
              <p className="text-5xl font-medium tracking-tight text-white">
                100+
              </p>

              <p className="mt-3 text-sm tracking-widest text-gray-500">
                DSA PROBLEMS
              </p>
            </div>

            <div>
              <p className="text-5xl font-medium tracking-tight text-white">
                2+
              </p>

              <p className="mt-3 text-sm tracking-widest text-gray-500">
                FULL-STACK PROJECTS
              </p>
            </div>
          </div>
        </div>

        {/* Closing line */}

        <div className="mt-20 flex justify-end">
          <p className="max-w-md text-right text-sm leading-7 text-gray-500">
            Still at the beginning.
            <br />
            But no longer starting from zero.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Experience;