import graph from "../../public/images/graph.png";
import trend from "../../public/images/trend.png";
import users from "../../public/images/users.png";
import thunder from "../../public/images/thunder.png";
import "../styles/features.css";

const Features = () => {
  const features = [
    {
      img: graph,
      heading: "Deal Management & Pipeline Tracking",
      para: "Visualize your entire sales pipeline at a glance. Track deals through every stage, from initial contact to closed-won, with intuitive drag-and-drop functionality.",
    },
    {
      img: trend,
      heading: "Advanced Analytics & Reporting",
      para: "Make data-driven decisions with comprehensive analytics. Monitor key metrics, forecast revenue, and identify trends with beautiful, real-time dashboards.",
    },
    {
      img: users,
      heading: "Contact & Lead Management",
      para: "Centralize all customer information in one place. Manage contacts, track interactions, and nurture leads with automated workflows and smart segmentation.",
    },
    {
      img: thunder,
      heading: "Sales Performance Monitoring",
      para: "Empower your team with performance insights. Track individual and team metrics, set goals, and celebrate wins with gamification features with live data tracking.",
    },
  ];

  return (
    <main id="features" className="features_component container-fluid my-3">
      <div>
        <h2 className="main_heading features_head mb-4">
          Powerful features designed to streamline your{" "}
          <span className="hero_head">Client Management</span>
        </h2>
        <div className="row g-4 p-4">
          {features.map((item) => (
            <div className="col-md-6 col-sm-12">
              <div className="features_item p-4">
                <img src={item.img} alt={item.heading} />
                <h4>{item.heading}</h4>
                <p className="sub_para">{item.para}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Features;
