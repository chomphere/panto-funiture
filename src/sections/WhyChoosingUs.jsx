export default function WhyChoosingUs() {
  return (
    <section className="py-24 bg-light">
      <div className="max-w-[1280px] mx-auto px-6">

        {/* FLEX ROW — TITLE LEFT, FEATURES RIGHT */}
        <div className="flex flex-col md:flex-row justify-between gap-16">

          {/* LEFT SIDE TITLE */}
          <h2 className="text-[42px] font-bold font-gilroy text-dark md:w-1/3">
            Why 
            <br />
            Choosing Us
          </h2>

          {/* RIGHT SIDE FEATURES IN A ROW */}
          <div className="flex flex-col md:flex-row gap-20 md:w-2/3">

            {/* ITEM 1 */}
            <div className="md:w-1/3">
              <h3 className="text-[24px] font-gilroy font-semibold text-dark">
                Luxury facilities
              </h3>
              <p className="text-[16px] text-grey mt-3 leading-relaxed">
The advantage of hiring a workspace with us is that givees you comfortable service and all-around facilities.              </p>
              <button className="mt-4 text-[14px] text-accent font-gilroy font-medium">
                More Info →
              </button>
            </div>

            {/* ITEM 2 */}
            <div className="md:w-1/3">
              <h3 className="text-[24px] font-gilroy font-semibold text-dark">
                Affordable Price
              </h3>
              <p className="text-[16px] text-grey mt-3 leading-relaxed">
You can get a workspace of the highst quality at an affordable price and still enjoy the facilities that are oly here.          </p>    
<button className="mt-4 text-[14px] text-accent font-gilroy font-medium">
                More Info →
              </button>
            </div>

            {/* ITEM 3 */}
            <div className="md:w-1/3">
              <h3 className="text-[24px] font-gilroy font-semibold text-dark">
                Many Choices
              </h3>
              <p className="text-[16px] text-grey mt-3 leading-relaxed">
We provide many unique work space choices so that you can choose the workspace to your liking.              </p>
              <button className="mt-4 text-[14px] text-accent font-gilroy font-medium">
                More Info →
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
