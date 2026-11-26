
import {
  PiggyBank,
  HandCoins,
  CalendarDays,
  Users,
  Wallet,
  ShieldCheck,
  FileText,
} from "lucide-react";

function SummaryCards({ cards = [] }) {

  function getIcon(icon) {
    const icons = {
      piggy: PiggyBank,
      loan: HandCoins,
      calendar: CalendarDays,
      users: Users,
      wallet: Wallet,
      savings: PiggyBank,
      contributions: HandCoins,
      shield: ShieldCheck,
      reports: FileText,
    };

    return icons[icon] || Wallet;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">

      {cards.map(function (card, index) {
        const Icon = getIcon(card.icon);

        return (
          <div
            key={card.id || index}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center gap-5"
          >
            <div className="bg-green-100 text-green-800 p-4 rounded-full">
              <Icon size={30} />
            </div>

            <div>
              <p className="text-gray-500 text-sm ">
                {card.title}
              </p>

              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mt-1">
                {card.amount}
              </h2>

              <p className="text-green-700 text-sm mt-2">
                {card.change}
              </p>
            </div>
          </div>
        );
      })}

    </div>
  );
}

export default SummaryCards;
