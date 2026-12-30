import React from "react";

export default function LandingPage({ onGetStarted }) {
  const lines = [
    [80, 90, 290, 10],
    [290, 10, 450, 130],
    [450, 130, 700, 20],
    [700, 20, 900, 100],
    [900, 100, 1100, 15],
    [1100, 15, 1280, 150],
    [80, 90, 160, 350],
    [290, 10, 200, 400],
    [450, 130, 400, 480],
    [700, 20, 520, 440],
    [900, 100, 1000, 450],
    [520, 440, 800, 410],
    [800, 410, 1000, 450],
    [1000, 450, 1060, 550],
    [1060, 550, 780, 520],
    [780, 520, 650, 410],
    [650, 410, 520, 440],
    [800, 410, 900, 300],
    [900, 300, 1280, 270],
  ];

  const points = [
    [80, 90], [290, 10], [450, 130],
    [700, 20], [900, 100], [1100, 15],
    [1280, 150], [160, 350], [200, 400],
    [400, 480], [520, 440], [1000, 450],
    [1060, 550], [780, 520], [650, 410],
    [800, 410], [900, 300], [1280, 270],
  ];

  const features = [
    "Smarter understanding",
    "Faster department routing",
    "Transparent public tracking",
    "Accessible to every citizen",
  ];

  const handleGetStarted = () => {
    if (onGetStarted) {
      onGetStarted();
    } else {
      document.getElementById("access")?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white via-[#eef8fd] to-[#cce8f8] text-[#174f6c]"
    >

      {/* BACKGROUND NETWORK */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          viewBox="0 0 1400 650"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full opacity-50"
        >
          {lines.map((line, i) => (
            <line
              key={i}
              x1={line[0]}
              y1={line[1]}
              x2={line[2]}
              y2={line[3]}
              stroke="#82b5ce"
              strokeWidth="1.2"
            />
          ))}

          {points.map((point, i) => (
            <g key={i}>
              <circle
                cx={point[0]}
                cy={point[1]}
                r="9"
                fill="#77b8dc"
                opacity="0.12"
              />
              <circle
                cx={point[0]}
                cy={point[1]}
                r="4"
                fill="#5d91aa"
                opacity="0.65"
              />
            </g>
          ))}
        </svg>

        <div className="absolute inset-0 bg-gradient-to-r from-white/35 via-transparent to-transparent" />
      </div>

      {/* NAVIGATION BAR */}
      <header className="relative z-20 mx-auto flex h-[74px] max-w-[1280px] items-center justify-between px-6 md:px-12 lg:px-16">

        {/* LOGO */}
        <a href="#home" className="flex items-center gap-3">

          {/* Replace this SVG with your official logo */}
          <svg
            width="32"
            height="36"
            viewBox="0 0 40 44"
            fill="none"
          >
            <path
              d="M7 10H29L34 15H17L9 23L15 29L26 18"
              stroke="#123B59"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15 29L21 35L34 22"
              stroke="#1686BD"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span className="text-[21px] font-bold tracking-[1.5px] text-[#245a75]">
            SAMADHAN
          </span>
        </a>

        {/* NAVIGATION LINKS */}
        <nav className="hidden items-center gap-9 md:flex">
          {[
            ["Home", "#home"],
            ["Access", "#access"],
            ["Features", "#features"],
            ["Settings", "#settings"],
          ].map(([name, link], index) => (
            <a
              key={name}
              href={link}
              className={`relative py-2 text-sm font-medium transition-colors hover:text-[#1686bd]
                ${
                  index === 0
                    ? "text-[#174f6c] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#1686bd]"
                    : "text-[#526b7b]"
                }`}
            >
              {name}
            </a>
          ))}
        </nav>

        {/* TOP GET STARTED */}
        <button
          onClick={handleGetStarted}
          className="rounded-full bg-[#205d7c] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#205d7c]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#174760]"
        >
          Get Started
        </button>

      </header>

      {/* HERO CONTENT */}
      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-74px)] max-w-[1280px] flex-col justify-between px-6 md:px-12 lg:px-16">

        <div className="flex flex-1 items-center py-12 md:py-16">

          <div className="max-w-[790px]">

            {/* SUBHEADING */}
            <p className="mb-7 text-sm font-semibold tracking-wide text-[#3785ac] md:text-[15px]">
              AI-Powered Intelligent Grievance Redressal
            </p>

            {/* MAIN HEADING */}
            <h1 className="mb-7 text-[48px] font-bold leading-[1.08] tracking-[-2px] text-[#174f6c] sm:text-[60px] md:text-[76px] lg:text-[82px]">
              Your Voice.
              <br />

              <span className="text-[#3189bd]">
                Our Intention.
              </span>

              <br />

              Better Governance.
            </h1>

            {/* DESCRIPTION */}
            <p className="mb-10 max-w-[690px] text-base leading-[1.9] text-[#526d7d] md:text-lg">
              Samadhan transforms how citizens connect with public
              institutions. Using intelligent classification, accurate
              department routing, and transparent tracking, every
              grievance moves from submission to meaningful resolution
              faster and more fairly.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap items-center gap-4">

              <button
                onClick={handleGetStarted}
                className="group flex items-center gap-3 rounded-full bg-[#205d7c] px-8 py-[18px] text-[15px] font-semibold text-white shadow-xl shadow-[#205d7c]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#174760]"
              >
                Get Started

                <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>

              <a
                href="#features"
                className="rounded-full border border-[#c6dce8] bg-white/75 px-7 py-[17px] text-[15px] font-medium text-[#245a75] backdrop-blur-sm transition-all duration-300 hover:border-[#3189bd] hover:bg-white"
              >
                Explore Capabilities
              </a>

            </div>

          </div>
        </div>

        {/* BOTTOM FEATURE STRIP */}
        <div className="relative flex flex-wrap items-center justify-between gap-x-5 gap-y-4 border-t border-[#b8d2df]/50 py-8 text-[13px] font-medium text-[#245a75] md:text-sm">

          {features.map((feature, index) => (
            <React.Fragment key={feature}>

              <span className="transition-colors duration-300 hover:text-[#1686bd]">
                {feature}
              </span>

              {index !== features.length - 1 && (
                <span className="hidden text-[#91b5c7] md:block">
                  ·
                </span>
              )}

            </React.Fragment>
          ))}

        </div>

      </main>

    </section>
  );
}