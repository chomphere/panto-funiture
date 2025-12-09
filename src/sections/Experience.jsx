import expMain from "../assets/images/green-sofa.jpg";
import mat1 from "../assets/images/material1.jpg";
import mat2 from "../assets/images/material2.jpg";
import mat3 from "../assets/images/material3.jpg";

export default function Experience() {
  return (
    <section className="py-32 bg-light">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* ---------------- EXPERIENCE SECTION ---------------- */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-20 mb-40">
          {/* LEFT IMAGE W/ GRAY BOX */}
          <div className="relative md:w-1/2 flex justify-center">
            {/* Grey block behind image */}
            <div className="absolute -top-10 left-10 w-[420px] h-[280px] bg-[#F2F2F2] rounded-3xl"></div>
            <div className="absolute right-40 w-[420px] h-[280px] bg-[#F2F2F2] rounded-3xl"></div>

            <img
              src={expMain}
              className="relative w-[520px] rounded-3xl shadow-xl"
            />
          </div>

          {/* RIGHT TEXT */}
          <div className="md:w-1/2">
            <p className="uppercase tracking-[3px] text-[18px] text-accent font-semibold">
              Experiences
            </p>

            <h2 className="text-[42px] font-bold font-gilroy leading-[1.2] text-dark mt-3">
              We Provide You The <br /> Best Experience
            </h2>

            <p className="text-[18px] text-grey mt-6 leading-relaxed max-w-[420px]">
              You don’t have to worry about the result because all of these
              interiors are made by people who are professionals in their fields
              with an elegant and lucurious style and with premium quality
              materials
            </p>
            <button className="mt-6 text-[14px] text-accent font-medium flex items-center gap-2">
              More Info <span className="text-[20px]">→</span>
            </button>
          </div>
        </div>

        {/* ---------------- MATERIALS SECTION ---------------- */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-20">
          {/* LEFT TEXT */}
          <div className="md:w-1/2">
            <p className="uppercase tracking-[3px] text-[18px] text-accent font-semibold">
              Materials
            </p>

            <h2 className="text-[42px] font-bold font-gilroy leading-[1.2] text-dark mt-3">
              Very Serious <br /> Materials For Making <br /> Furniture
            </h2>

            <p className="text-[18px] text-grey mt-6 leading-relaxed max-w-[420px]">
              Because panto was very serious about designing furniture for our
              environment, using a very expensive and famous capital but at a
              relatively low price
            </p>

            <button className="mt-6 text-[14px] text-accent font-medium flex items-center gap-2">
              More Info <span className="text-[20px]">→</span>
            </button>
          </div>

          {/* RIGHT IMAGE GROUP */}
          <div className="relative md:w-1/2">
            {/* SMALL TOP IMAGE */}
            <img
              src={mat1}
              className="w-[220px] h-[180px] rounded-3xl object-cover mb-6"
            />

            {/* MIDDLE SMALL IMAGE */}
            <img
              src={mat2}
              className="w-[220px] h-[180px] rounded-3xl object-cover mb-6"
            />

            {/* LARGE MAIN IMAGE */}
            <img
              src={mat3}
              className="w-[300px] h-[250px] absolute right-0 top-10 rounded-3xl object-cover  z-10"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
