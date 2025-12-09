import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-900 py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        {/* Left: Logo + Description */}
        <div className="flex-1 min-w-[260px]">
          <h1 className="text-3xl font-bold mb-4">Panto</h1>
          <p className="text-gray-600 text-sm leading-relaxed max-w-[380px]">
            The advantage of hiring a workspace with us is that givees you
            comfortable service and all-around facilities.
          </p>
        </div>

        {/* Middle Columns */}
        <div className="flex flex-1 gap-12 justify-between min-w-[400px]">
          {/* Services */}
          <div className="flex flex-col gap-2">
            <h4 className="text-orange-500 font-semibold">Services</h4>
            <a href="#" className="text-gray-900 text-sm hover:underline">
              Email Marketing
            </a>
            <a href="#" className="text-gray-900 text-sm hover:underline">
              Campaigns
            </a>
            <a href="#" className="text-gray-900 text-sm hover:underline">
              Branding
            </a>
          </div>

          {/* Furniture */}
          <div className="flex flex-col gap-2">
            <h4 className="text-orange-500 font-semibold">Furniture</h4>
            <a href="#" className="text-gray-900 text-sm hover:underline">
              Beds
            </a>
            <a href="#" className="text-gray-900 text-sm hover:underline">
              Chair
            </a>
            <a href="#" className="text-gray-900 text-sm hover:underline">
              All
            </a>
          </div>

          {/* Follow Us */}
          <div className="flex flex-col gap-2">
            <h4 className="text-orange-500 font-semibold">Follow Us</h4>
            <a
              href="#"
              className="flex items-center gap-2 text-gray-900 text-sm hover:underline"
            >
              <FaFacebookF /> Facebook
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-gray-900 text-sm hover:underline"
            >
              <FaTwitter /> Twitter
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-gray-900 text-sm hover:underline"
            >
              <FaInstagram /> Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center mt-8 text-sm text-gray-400 gap-4 sm:gap-0">
        <span>© 2021</span>
        <div className="flex gap-5">
          <a href="#" className="hover:underline">
            Terms & Conditions
          </a>
          <a href="#" className="hover:underline">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
