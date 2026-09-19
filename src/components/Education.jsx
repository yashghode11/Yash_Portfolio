import React from "react";

const education = [
  {
    period: "2022 — 2026",
    degree: "Bachelor of Engineering",
    field: "Electronics and Telecommunication Engineering",
    institution:
      "Sahyadri Valley College of Engineering and Technology, Pune",
    result: "7.44 CGPA",
    description:
      "Completed my engineering degree while building a strong foundation in programming, data structures, web development, databases, and full-stack application development.",
    status: "COMPLETED",
  },
  {
    period: "2020 — 2022",
    degree: "Higher Secondary Education",
    field: "Science",
    institution:
      "Vidyabharati Junior College, Karanja (Lad), Dist. Washim",
    result: null,
    description:
      "Completed higher secondary education with a foundation in mathematics, science, and computer-related fundamentals.",
    status: "COMPLETED",
  },
  {
    period: "2019 — 2020",
    degree: "Secondary Education",
    field: "School Education",
    institution: "Maharashtra State Board",
    result: null,
    description:
      "Completed secondary education and developed the academic foundation that led me toward engineering and technology.",
    status: "COMPLETED",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="relative scroll-mt-32 overflow-hidden px-6 py-32"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Header */}

        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-medium tracking-widest text-gray-500">
              05 / EDUCATION
            </p>

            <p className="mt-6 hidden max-w-xs text-sm leading-7 text-gray-600 md:block">
              The academic foundation underneath everything I build.
            </p>
          </div>

          <div className="min-w-0">
            <h2 className="max-w-2xl text-4xl font-medium leading-tight tracking-tight text-white md:text-5xl">
              The academic
              <br />
              side of the story.
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-400">
              Engineering gave me the foundation. Building software showed me
              where I wanted to take it.
            </p>
          </div>
        </div>

        {/* Education Timeline */}

        <div className="mt-24">
          {education.map((item, index) => (
            <div
              key={`${item.period}-${item.degree}`}
              className="group border-t border-white/10 py-12"
            >
              <div className="grid gap-8 md:grid-cols-[140px_minmax(0,1fr)_220px]">
                {/* Year */}

                <div>
                  <p
                    className={`text-sm font-medium tracking-widest transition-colors duration-300 ${
                      index === 0
                        ? "text-white"
                        : "text-gray-600 group-hover:text-gray-400"
                    }`}
                  >
                    {item.period}
                  </p>
                </div>

                {/* Main Content */}

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs tracking-[0.2em] text-gray-600">
                      {item.status}
                    </span>

                    {index === 0 && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-gray-400"
                      />
                    )}
                  </div>

                  <h3 className="mt-4 text-3xl font-medium tracking-tight text-white md:text-4xl">
                    {item.degree}
                  </h3>

                  <p className="mt-2 text-lg text-gray-400">
                    {item.field}
                  </p>

                  {item.result && (
                    <p className="mt-4 text-sm font-medium tracking-widest text-gray-500">
                      {item.result}
                    </p>
                  )}

                  <p className="mt-6 max-w-2xl text-base leading-7 text-gray-500 md:text-lg">
                    {item.description}
                  </p>
                </div>

                {/* Institution */}

                <div className="min-w-0 md:border-l md:border-white/10 md:pl-8">
                  <p className="text-xs tracking-[0.18em] text-gray-600">
                    INSTITUTION
                  </p>

                  <p className="mt-3 text-sm leading-6 text-gray-400">
                    {item.institution}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Last Border */}

          <div className="border-t border-white/10" />
        </div>
      </div>
    </section>
  );
};

export default Education;