import { checkout } from "../utils/checkout";

function Plans() {
  const plans = [
    {
      id: "basic-plan-001",
      title: "Basic Plan",
      price: 10,
      features: ["1 Project", "Email Support", "Community Access"],
      color: "from-blue-400 to-indigo-600",
    },
    {
      id: "pro-plan-123",
      title: "Pro Plan",
      price: 20,
      features: ["10 Projects", "Priority Support", "Advanced Analytics"],
      color: "from-green-400 to-emerald-600",
    },
    {
      id: "enterprise-plan-456",
      title: "Enterprise",
      price: 50,
      features: ["Unlimited Projects", "24/7 Support", "Dedicated Manager"],
      color: "from-purple-400 to-pink-600",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-16 px-6 w-full">
      <h1 className="text-4xl font-extrabold text-gray-800 mb-12 text-center">
        Choose Your Plan
      </h1>

      <div className="grid gap-8 md:grid-cols-3 max-w-6xl w-full">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`bg-white shadow-xl rounded-2xl p-8 flex flex-col items-center border-t-8 border-transparent bg-gradient-to-br ${plan.color} text-white`}
          >
            <h2 className="text-2xl font-bold mb-4">{plan.title}</h2>
            <p className="text-4xl font-extrabold mb-6">
              ${plan.price}
              <span className="text-lg font-medium">/month</span>
            </p>
            <ul className="mb-8 space-y-2 text-center">
              {plan.features.map((feature, i) => (
                <li key={i} className="text-white/90">
                  ✅ {feature}
                </li>
              ))}
            </ul>
            <button
              onClick={() => checkout([{ ...plan, quantity: 1 }])}
              className="bg-white text-gray-800 font-semibold px-6 py-2 rounded-lg shadow hover:bg-gray-100 transition"
            >
              Subscribe Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Plans;
