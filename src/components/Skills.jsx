import React, { useState } from "react";

const skillGroups = [
  {
    number: "01",
    category: "FRONTEND",
    description:
      "Building interfaces that feel clear, responsive and deliberate.",
    skills: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
    usedIn: ["Wanderlust", "Zerodha Clone"],
  },
  {
    number: "02",
    category: "BACKEND",
    description:
      "Turning interfaces into working systems through APIs and server-side logic.",
    skills: ["Node.js", "Express.js", "REST APIs"],
    usedIn: ["Wanderlust", "Zerodha Clone"],
  },
  {
    number: "03",
    category: "DATA",
    description:
      "Giving applications somewhere to store, retrieve and manage information.",
    skills: ["MongoDB", "SQL"],
    usedIn: ["Wanderlust", "Zerodha Clone"],
  },
  {
    number: "04",
    category: "FUNDAMENTALS",
    description:
      "The concepts I keep strengthening underneath the stack.",
    skills: ["Java", "OOP", "DSA"],
    usedIn: ["Problem Solving", "Programming Fundamentals"],
  },
  {
    number: "05",
    category: "TOOLS",
    description:
      "The tools that keep development organised from code to deployment.",
    skills: ["Git", "GitHub", "VS Code"],
    usedIn: ["All Projects"],
  },
];

const SkillRow = ({ group, index, isActive, onToggle, onActivate, onDeactivate }) => {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={isActive}
      onMouseEnter={onActivate}
      onMouseLeave={onDeactivate}
      onClick={() => onToggle(index)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onToggle(index);
        }
      }}
      className="group cursor-pointer border-t border-white/10 py-10 outline-none focus-visible:bg-white/[0.02]"
    >
      <div className="grid gap-8 md:grid-cols-[80px_180px_minmax(0,1fr)_40px] md:items-start">
        {/* Number */}
        <span className="text-sm tracking-widest text-gray-600">
          {group.number}
        </span>

        {/* Category */}
        <div>
          <p
            className={`text-sm font-medium tracking-[0.18em] transition-colors duration-300 ${
              isActive ? "text-white" : "text-gray-500"
            }`}
          >
            {group.category}
          </p>
        </div>

        {/* Content */}
        <div className="min-w-0">
          {/* Skills */}
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {group.skills.map((skill) => (
              <span
                key={skill}
                className={`text-2xl font-medium tracking-tight transition-colors duration-300 md:text-3xl ${
                  isActive
                    ? "text-white"
                    : "text-gray-300 group-hover:text-white"
                }`}
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Expanded information */}
          <div
            className={`grid transition-all duration-300 ${
              isActive
                ? "mt-7 grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="grid gap-8 border-t border-white/10 pt-6 md:grid-cols-2">
                {/* Description */}
                <div className="min-w-0">
                  <p className="max-w-md text-sm leading-7 text-gray-500">
                    {group.description}
                  </p>
                </div>

                {/* Used In */}
                <div className="min-w-0">
                  <p className="text-xs tracking-[0.2em] text-gray-600">
                    USED IN
                  </p>

                  <div className="mt-3 space-y-1">
                    {group.usedIn.map((project) => (
                      <p
                        key={project}
                        className="text-sm text-gray-400"
                      >
                        → {project}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Arrow */}
        <div className="hidden md:block">
          <span
            className={`inline-block text-lg transition-all duration-300 ${
              isActive
                ? "translate-x-1 text-white"
                : "text-gray-700"
            }`}
          >
            ↗
          </span>
        </div>
      </div>
    </div>
  );
};

const Skills = () => {
  const [activeGroup, setActiveGroup] = useState(null);

  const handleToggle = (index) => {
    setActiveGroup((current) =>
      current === index ? null : index
    );
  };

  return (
    <section
      id="skills"
      className="relative scroll-mt-32 overflow-hidden px-6 py-32"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Header */}

        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-medium tracking-widest text-gray-500">
              04 / HOW I BUILD
            </p>
          </div>

          <div className="min-w-0">
            <h2 className="max-w-2xl text-4xl font-medium leading-tight tracking-tight text-white md:text-5xl">
              The tools behind
              <br />
              the things I build.
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-400">
              Technologies I use to turn ideas into working applications —
              and the fundamentals I keep building on.
            </p>
          </div>
        </div>

        {/* Skill Index */}

        <div className="mt-24">
          {skillGroups.map((group, index) => (
            <SkillRow
              key={group.number}
              group={group}
              index={index}
              isActive={activeGroup === index}
              onToggle={handleToggle}
              onActivate={() => setActiveGroup(index)}
              onDeactivate={() => setActiveGroup(null)}
            />
          ))}

          {/* Last border */}
          <div className="border-t border-white/10" />
        </div>

        {/* Closing statement */}

        <div className="mt-20 flex justify-end">
          <div className="text-right">
            <p className="text-xs tracking-[0.2em] text-gray-600">
              THE STACK CHANGES.
            </p>

            <p className="mt-2 text-sm text-gray-500">
              The fundamentals stay.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;