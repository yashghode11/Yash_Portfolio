import React from "react";
import yash from "../assets/yash.jpg";

const About = () => {
  return (
    <section
      id="about"
      className="relative scroll-mt-32 overflow-hidden px-6 py-20"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* About */}
        <div className="grid gap-16 md:grid-cols-[0.8fr_1.2fr]">
          {/* Left */}
          <div className="min-w-0">
            <h3 className="text-sm font-medium tracking-widest text-gray-500">
              01 / ABOUT
            </h3>

            <p className="mt-6 max-w-md text-4xl font-medium leading-tight tracking-tight text-white md:text-5xl">
              A little about
              <br />
              the person behind
              <br />
              the code.
            </p>
          </div>

          {/* Right */}
          <div className="min-w-0">
            <div className="space-y-6">
              <p className="text-lg leading-8 text-gray-300">
                I'm Yash — a Software Engineering student who enjoys
                turning ideas into things people can actually use.
              </p>

              <p className="text-lg leading-8 text-gray-400">
                I work mainly with the MERN stack, while keeping Java
                and DSA as an important part of my fundamentals.
              </p>
            </div>

            {/* Profile Image */}
            <div className="mt-10">
              <img
                src={yash}
                alt="Yash Ghode"
                loading="lazy"
                decoding="async"
                className="
                  h-[28rem] w-full max-w-md
                  border border-white/10
                  object-cover
                "
              />

              <p className="mt-3 text-sm italic text-gray-500">
                — that's me, somewhere between code and coffee.
              </p>
            </div>
          </div>
        </div>

        {/* Currently */}
        <div className="mt-24 border-t border-white/10 pt-10">
          <h3 className="text-sm font-medium tracking-widest text-gray-500">
            02 / CURRENTLY
          </h3>

          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {/* Building */}
            <div className="min-w-0">
              <h4 className="text-sm font-semibold tracking-widest text-white">
                BUILDING
              </h4>

              <div className="mt-4 space-y-2 text-gray-400">
                <p>Full-stack applications</p>
                <p>React projects</p>
                <p>REST APIs</p>
              </div>
            </div>

            {/* Learning */}
            <div className="min-w-0">
              <h4 className="text-sm font-semibold tracking-widest text-white">
                LEARNING
              </h4>

              <div className="mt-4 space-y-2 text-gray-400">
                <p>Java + DSA</p>
                <p>Backend development</p>
                <p>Better architecture</p>
              </div>
            </div>

            {/* Looking For */}
            <div className="min-w-0">
              <h4 className="text-sm font-semibold tracking-widest text-white">
                LOOKING FOR
              </h4>

              <div className="mt-4 space-y-2 text-gray-400">
                <p>Software engineering</p>
                <p>Opportunities where I can</p>
                <p>learn, build and contribute.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;