
import { Sprout } from "lucide-react";

function FooterBanner() {
  return (
    <div className="mt-7 bg-green-100 rounded-xl p-6 flex items-center gap-4">
      <div className="text-green-800">
        <Sprout size={45} />
      </div>

      <div>
        <h2 className="text-xl font-bold text-green-950">
          Together We Grow!
        </h2>

        <p className="text-gray-700 mt-1">
          Manage your chama, grow your savings and achieve your goals.
        </p>
      </div>
    </div>
  );
}

export default FooterBanner;
