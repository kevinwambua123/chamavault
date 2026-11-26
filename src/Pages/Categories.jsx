
import { Link } from "react-router"

function categories() {
  return (
    <div className="bg-white px-6 py-20 text-center">

      <h1 className="text-5xl font-bold text-green-950 mb-5">
        Welcome to ChamaVault
      </h1>

      <p className="text-gray-600 text-lg mb-10">
        Manage your Chama contributions, savings and activities
        in one secure platform.
      </p>

      <h2 className="text-2xl font-bold text-green-950 mb-5">
        Choose Your Chama Category
      </h2>

      <select className="border border-gray-300 rounded-lg p-4 w-full max-w-md">
        <option value="">Select Chama Category</option>
        <option value="savings">Savings</option>
        <option value="burial">Burial</option>
        <option value="welfare">Welfare</option>
        <option value="emergency">Emergency</option>
        <option value="merry-go-round">Merry-Go-Round</option>
        <option value="loans">Loans</option>
      </select>

      <div className="mt-8">
        <Link
          to="/signup"
          className="bg-yellow-500 px-10 py-3 rounded-lg font-bold text-green-950"
        >
          Join Now
        </Link>
      </div>

    </div>
  );
}

export default categories;
