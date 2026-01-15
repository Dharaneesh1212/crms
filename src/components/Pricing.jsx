import "../styles/pricing.css";

const Pricing = () => {
  const pricingPlans = [
    {
      id: 1,
      tag: "Starter",
      price: "$29",
      features: [
        "Up to 1,000 contacts",
        "Basic pipeline management",
        "Email integration",
        "Mobile app access",
        "Standard support",
      ],
    },
    {
      id: 2,
      tag: "Professional",
      price: "$79",
      features: [
        "Up to 10,000 contacts",
        "Advanced analytics",
        "Custom workflows",
        "API access",
        "Priority support",
        "Team collaboration tools",
      ],
    },
    {
      id: 3,
      tag: "Enterprise",
      price: "$199",
      features: [
        "Unlimited contacts",
        "Advanced AI insights",
        "Custom integrations",
        "24/7 premium support",
        "Advanced security features",
      ],
    },
  ];

  return (
    <main id="pricing" className="container mb-5">
      <div className="text-center mb-5">
        <h2 className="main_heading pricing_head">
          Simple <span className="hero_head">Transparent Pricing</span>
        </h2>
        <p className="para">
          Choose the perfect plan for your team. All plans include a 14-day free
          trial.
        </p>
      </div>

      <div className="row g-4 justify-content-center">
        {pricingPlans.map((item, index) => {
          const isFeatured = index === 1;

          return (
            <div className="col-lg-4 col-md-6 col-sm-12" key={item.id}>
              <div
                className={`pricing_item p-4 ${
                  isFeatured ? "pricing_featured" : ""
                }`}
              >
                <h3 className="fw-semibold">{item.tag}</h3>

                <h2>
                  {item.price}
                  <span className="sub_para"> /month</span>
                </h2>

                <ul className="sub_para">
                  {item.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>

                <button
                  className={`w-100 ${
                    isFeatured ? "button_third" : "button_fourth"
                  }`}
                >
                  Start Free Trial
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
};

export default Pricing;
