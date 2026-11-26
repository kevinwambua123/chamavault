import {
  Mail,
  Phone,
  MapPin,
  Banknote,
  Smartphone,
  Landmark,
} from "lucide-react";
import logo from "../assets/images/logo.svg";
import { Link } from "react-router";

function Footer() {
  return (
    <footer className="bg-[#063D30] text-[#FFE6A0] rounded-lg">
      <div className="max-w-[1600px] mx-auto px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <img className="w-15 h-15" src={logo} />

              <div>
                <h1 className="text-3xl lg:text-4xl font-extrabold text-[#E7BD50]">
                  ChamaVault
                </h1>

                <p className="text-white text-sm font-semibold">
                  Save together Grow together
                </p>
              </div>
            </div>

            <p className="text-white text-lg font-semibold leading-7 mb-9">
              The safest way to run your Chama in Kenya.
            </p>

            <div className="flex flex-wrap gap-2">
              <div className="flex items-center gap-2 border border-[#E7BD50] rounded-full px-3 py-3 text-[#E7BD50]">
                <Banknote size={20} />
                <span className="text-sm font-bold">M-Pesa</span>
              </div>

              <div className="flex items-center gap-2 border border-[#E7BD50] rounded-full px-3 py-3 text-[#E7BD50]">
                <Smartphone size={20} />
                <span className="text-sm font-bold">Airtel Money</span>
              </div>

              <div className="flex items-center gap-2 border border-[#E7BD50] rounded-full px-3 py-3 text-[#E7BD50]">
                <Landmark size={20} />
                <span className="text-sm font-bold">Bank</span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#E7BD50] mb-7 ">Explore</h2>

            <ul className="flex flex-col gap-4 text-lg font-semibold">
              <Link to="/"><li className="hover:text-white transition cursor-pointer">Home</li></Link>

              <Link to="/Categories"><li className="hover:text-white transition cursor-pointer">Categories</li></Link>

              <li className="hover:text-white transition cursor-pointer">How It Works</li>

             <Link to="/About us"><li className="hover:text-white transition cursor-pointer">About Us</li></Link>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#E7BD50] mb-7">Support</h2>

            <ul className="flex flex-col gap-4 text-lg font-semibold">
              <li className="hover:text-white transition cursor-pointer">Help Centre</li>

              <li className="hover:text-white transition cursor-pointer">Contact Us</li>

              <li className="hover:text-white transition cursor-pointer">Privacy Policy</li>

              <li className="hover:text-white transition cursor-pointer">Terms of Service</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#E7BD50] mb-7">Contact</h2>
            <ul className="flex flex-col gap-6 text-white font-semibold">
              <li className="flex items-center gap-3">
                <Mail size={23} className="text-[#E7BD50] shrink-0" />

                <a
                  href="mailto:support@chamavault.co.ke"
                  className="hover:text-[#E7BD50] transition break-all"
                >
                  support@chamavault.co.ke
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={23} className="text-[#E7BD50] shrink-0" />

                <a
                  href="tel:+254712345678"
                  className="hover:text-[#E7BD50] transition"
                >
                  +254 712 345 678
                </a>
              </li>

              <li className="flex items-center gap-3">
                <MapPin size={23} className="text-[#E7BD50] shrink-0" />

                <span>Nairobi, Kenya</span>
              </li>
            </ul>
            <li className="mt-8 block  text-center bg-[#E7BD50] text-[#063D30] text-xl font-bold py-4 rounded-2xl hover:bg-[#F2CF70] transition duration-300 ">
              Join Free
            </li>
          
          </div>
        </div>
      </div>

      <div className="border-t-2 border-[#D6AA46]">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-12 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[#FFE6A0] font-semibold text-center">
            © {new Date().getFullYear()} ChamaVault. All rights reserved.
          </p>

          <p className="text-[#FFE6A0] font-semibold">Made in Kenya 🇰🇪</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
