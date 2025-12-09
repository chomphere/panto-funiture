import searchIcon from "../assets/images/search.png";

export default function Hero() {
  return (
    <section className="relative text-white pt-48 pb-28 flex flex-col items-center">
      {/* TITLE */}
      <div className="text-center max-w-[900px] px-6">
        <h1 className="text-[80px] md:text-6xl font-gilroy font-bold leading-tight">
          Make Your Interior More <br />
          Minimalistic & Modern
        </h1>

        <p className="mt-6 text-[24px] text-white/70 max-w-xl mx-auto">
          Turn your room with panto into a lot more minimalist and modern with
          ease and speed
        </p>
      </div>

      {/* SEARCH BAR – CENTERED */}
      <div
        className="mt-10 flex items-center bg-white/15 backdrop-blur-lg 
                      border border-white/30 rounded-full w-full max-w-xl p-3"
      >
        <input
          type="text"
          placeholder="Search furniture"
          className="bg-transparent flex-1 text-white/70 placeholder:text-white/60 
                     outline-none pl-4"
        />

        <button className="bg-accent w-10 h-10 rounded-full flex items-center justify-center">
          <img src={searchIcon} className="w-5" />
        </button>
      </div>

      {/* BOTTOM GRADIENT – START LOWER */}
    </section>
  );
}
