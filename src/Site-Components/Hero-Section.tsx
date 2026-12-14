import { features } from "../Utilities/data";
import { useNavigate } from "react-router-dom";

export default function HeroSection() {
  const navigate = useNavigate();
  return (
    <>
      <HeroMain navigate={navigate} />
      <FeaturesGrid />
    </>
  );
}

function HeroMain({ navigate }: { navigate: ReturnType<typeof useNavigate> }) {
  return (
    <section className="bg-[#13131A] relative overflow-hidden">
      {/* Subtle grid overlay, faded out towards the edges */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse at 70% 40%, #000 0%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at 70% 40%, #000 0%, transparent 70%)",
        }}
      />
      {/* Soft indigo glow behind the CV cards */}
      <div className="absolute -top-24 right-0 w-[640px] h-[640px] rounded-full bg-indigo-600/15 blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
        {/* Left: message and calls to action */}
        <div className="text-center lg:text-left">
          <p className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm font-semibold text-[#c9cbd8] mb-8">
            {[
              { text: "Open source", dot: "bg-indigo-400" },
              { text: "Free to use", dot: "bg-emerald-400" },
              { text: "No sign-up needed", dot: "bg-amber-400" },
            ].map(item => (
              <span key={item.text} className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${item.dot}`} />
                {item.text}
              </span>
            ))}
          </p>

          <h1 className="text-white font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.06] mb-6">
            A CV that looks <span className="text-indigo-400">right</span>,
            <br className="hidden sm:block" /> built in minutes.
          </h1>

          <p className="text-[#8b8fa8] text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed mb-9">
            Pick a template, type your details and watch the PDF update as you go.
            Download it when you are happy. Nothing to install and no account to make.
          </p>

          <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-10">
            <button
              onClick={() => navigate("/create-cv")}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-7 py-3 rounded-lg text-sm transition-colors shadow-lg shadow-indigo-600/20"
            >
              Start building →
            </button>
            <button
              onClick={() => navigate("/templates")}
              className="border border-[#3d3f52] text-[#c9cbd8] hover:border-indigo-500/60 hover:text-white font-semibold px-7 py-3 rounded-lg text-sm transition-colors bg-transparent"
            >
              Browse templates
            </button>
          </div>

          {/* Quick facts */}
          <ul className="flex flex-wrap gap-x-6 gap-y-2 justify-center lg:justify-start text-sm text-[#8b8fa8]">
            {["Live PDF preview", "Data stays in your browser", "Selectable text"].map(fact => (
              <li key={fact} className="flex items-center gap-2">
                <span className="text-indigo-400 font-bold">✓</span>
                {fact}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: the kind of CVs it makes */}
        <CvCards />
      </div>
    </section>
  );
}

/** Two stylized CV pages (Modern Sidebar behind, Basic in front). Pure CSS, no images. */
function CvCards() {
  const bar = (w: string, c = "bg-slate-200") => <div className={`h-[5px] rounded-full ${c}`} style={{ width: w }} />;
  const heading = (t: string, c = "text-slate-700 border-slate-300") => (
    <div className={`text-[7px] font-bold tracking-[0.18em] uppercase border-b pb-1 mb-2 mt-3 ${c}`}>{t}</div>
  );
  return (
    <div className="relative mx-auto w-full max-w-[460px] h-[430px] sm:h-[520px] select-none" aria-hidden="true">
      {/* Back card: Modern Sidebar */}
      <div className="absolute right-0 top-0 w-[62%] aspect-[1/1.414] rounded-md bg-white shadow-2xl shadow-black/50 overflow-hidden flex rotate-[5deg] origin-bottom-left">
        <div className="w-[32%] bg-[#1e293b] p-3 flex flex-col gap-2">
          <div className="w-9 h-9 rounded-full bg-slate-500/50 mx-auto mb-1" />
          <div className="text-[6px] font-bold tracking-widest text-sky-400 border-b border-slate-600 pb-1">CONTACT</div>
          {bar("90%", "bg-slate-500/60")}{bar("70%", "bg-slate-500/60")}{bar("80%", "bg-slate-500/60")}
          <div className="text-[6px] font-bold tracking-widest text-sky-400 border-b border-slate-600 pb-1 mt-2">SKILLS</div>
          <div className="flex flex-wrap gap-1">
            {["w-7", "w-5", "w-8", "w-6"].map((w, i) => <div key={i} className={`h-2 ${w} rounded-sm bg-slate-600`} />)}
          </div>
        </div>
        <div className="flex-1 p-3">
          <div className="text-[13px] font-extrabold text-slate-900 leading-none">Your Name</div>
          <div className="text-[7px] font-bold text-sky-600 mt-1">Your Professional Title</div>
          <div className="mt-2 flex flex-col gap-1">{bar("100%")}{bar("92%")}{bar("60%")}</div>
          {heading("Experience", "text-slate-900 border-sky-400")}
          <div className="flex flex-col gap-1">{bar("55%", "bg-slate-400")}{bar("100%")}{bar("85%")}</div>
          <div className="flex flex-col gap-1 mt-2">{bar("48%", "bg-slate-400")}{bar("95%")}{bar("70%")}</div>
        </div>
      </div>

      {/* Front card: Basic CV */}
      <div className="absolute left-0 bottom-0 w-[66%] aspect-[1/1.414] rounded-md bg-white shadow-2xl shadow-black/60 p-4 -rotate-[4deg] origin-bottom-right ring-1 ring-white/10">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[15px] font-extrabold text-slate-900 leading-none">Your Name</div>
            <div className="text-[7px] text-slate-500 mt-1">Your Professional Title</div>
            <div className="text-[6px] text-blue-600 mt-1.5">you@example.com · github.com/you</div>
          </div>
          <div className="w-9 h-9 rounded-full bg-slate-200" />
        </div>
        <div className="mt-3 flex flex-col gap-1">{bar("100%")}{bar("90%")}</div>
        {heading("Experience")}
        <div className="flex justify-between items-center">{bar("38%", "bg-slate-500")}{bar("14%")}</div>
        <div className="flex flex-col gap-1 mt-1.5">{bar("100%")}{bar("78%")}</div>
        <div className="flex justify-between items-center mt-2.5">{bar("32%", "bg-slate-500")}{bar("14%")}</div>
        <div className="flex flex-col gap-1 mt-1.5">{bar("96%")}{bar("64%")}</div>
        {heading("Skills")}
        <div className="flex flex-wrap gap-1">
          {["w-9", "w-7", "w-10", "w-8", "w-6"].map((w, i) => <div key={i} className={`h-3 ${w} rounded-sm bg-slate-100 ring-1 ring-slate-200`} />)}
        </div>
      </div>
    </div>
  );
}

function FeaturesGrid() {
  return (
    <section className="bg-[#0f0f17] border-t border-[#2a2a38] py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="mono text-indigo-400 text-xs font-medium tracking-widest uppercase mb-3 text-center">
          Why Quick CV
        </p>
        <h2 className="text-white font-bold text-2xl sm:text-3xl text-center mb-12 tracking-tight">
          Everything you need, nothing you don't.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, id) => (
            <div
              key={id}
              className="bg-[#1a1a27] border border-[#2a2a38] hover:border-indigo-500/40 rounded-lg p-5 flex gap-4 items-start transition-colors"
            >
              <span className="text-indigo-400 mt-0.5 shrink-0 text-xl">{feature.icon}</span>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">{feature.feature}</h3>
                <p className="text-[#8b8fa8] text-sm leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
