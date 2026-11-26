import logo from "../assets/images/logo.svg";
import { Link } from "react-router";
function Navbar() {
  return (
    <nav className="w-full bg-[#123D2B] shadow-lg px-16 py-5 flex items-center justify-between   ">
      <div className="flex items-center gap-3">
        <img src={logo} alt="Chama vault's logo" width={50} />

        <h1 className="text-3xl font-bold text-white">ChamaVault</h1>
      </div>

      <ul className="flex items-center gap-6 text-[15px] font-semibold text-gray-800">
        <Link to="/">
          <li className="text-white border-b-2 border-amber-700 pb-1 hover:text-[#E7C45E cursor-pointer ">
            Home
          </li>
        </Link>

        <Link to="/categories">
          <li className="relative group flex items-center gap-1 text-white hover:text-[#E7C45E] cursor-pointer ">
            Categories
          </li>
        </Link>

        <Link to="/About">
          <li className="hover:text-[#E7C45E] text-white cursor-pointer">
            About Us
          </li>
        </Link>

        <Link to="/howWorks">
          <li className="hover:text-[#E7C45E] text-white cursor-pointer">
            How It Works
          </li>
        </Link>

        <Link to="/Help">
          <li className="hover:text-[#E7C45E] text-white cursor-pointer">
            Help / FAQ
          </li>
        </Link>

        <li className="hover:text-[#E7C45E] text-white cursor-pointer">
          Contact
        </li>
      </ul>

      <div className="flex items-center gap-4">
        <Link to="/Login">
          <button className="border-2 border-white  px-6 py-2 rounded-xl font-bold hover hover:bg-[#E7C45E]  transition  text-white cursor-pointer hover:border-[#0B3D2E] hover:text-[#123D2B]">
            Login
          </button>
        </Link>

        <Link to="/Signup">
          <button className="bg-[#E7C45E] text-green-950 px-6 py-2.5 rounded-xl font-bold hover:bg-[#D8B344] transition cursor-pointer">
            Sign Up
          </button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
