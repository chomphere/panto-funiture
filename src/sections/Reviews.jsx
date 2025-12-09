import leftArrow from "../assets/images/arrow-left.png";
import rightArrow from "../assets/images/arrow-right.png";
import cartIcon from "../assets/images/cart-white.png";

import product1 from "../assets/images/yellow-chair.jpg";
import product2 from "../assets/images/white-chair.jpg";
import product3 from "../assets/images/wood.jpg";

import person1 from "../assets/icons/person1.png";
import person2 from "../assets/icons/person2.png";
import person3 from "../assets/icons/person3.png";

export default function Reviews() {
  return (
    <section className="py-24 bg-light">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* TITLE + ARROWS */}
        <div className="flex items-center justify-between">
          <p className="uppercase tracking-[3px] text-[18px] text-accent font-semibold">
            Testimonials
          </p>
          <h2 className="text-[42px] font-bold text-dark font-gilroy">
            Our Client Reviews
          </h2>
        </div>

        {/* PRODUCT CARDS — SMALLER WIDTH LIKE FIGMA */}
        <div className="flex gap-10 overflow-x-auto scrollbar-none mt-12 pb-6">
          {/* CARD TEMPLATE */}
          {[product1, product2, product3].map((item, i) => (
            <div
              className="max-w-sm w-full rounded-3xl shadow-xl overflow-hidden p-6 flex items-end"
              style={{
                backgroundImage: `url(${item})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "480px",
              }}
            >
              {/* Inner White Floating Card */}
              <div className="w-full bg-white rounded-3xl shadow-lg p-6 text-center relative">
                {/* Avatar */}
                <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
                  <img
                    src={i === 0 ? person1 : i === 1 ? person2 : person3}
                    alt="avatar"
                    className="h-20 w-20 rounded-full border-4 border-white shadow-md"
                  />
                </div>

                <div className="mt-10">
                  <h2 className="font-bold text-lg">Ibuk Sukijan</h2>
                  <p className="text-gray-500 text-sm mb-3">Ibu Rumah Tangga</p>

                  <p className="text-gray-600 text-sm italic mb-4">
                    “Makasih Panto, aku sekarang berasa tinggal di apartment
                    karena barang-barang yang terlihat mewah”
                  </p>

                  {/* Stars */}
                  <div className="flex justify-center space-x-1 text-orange-400 text-lg">
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span className="text-gray-300">★</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
