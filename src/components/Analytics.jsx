import dollar from "../../public/images/dollar.png";
import deal from "../../public/images/deal.png";
import arrow from "../../public/images/arrow.png";
import badge from "../../public/images/badge.png";
import "../styles/analytics.css";
import pipeline from "../../public/images/pipelines.png";
import sales from "../../public/images/sales_growth.png";

const Analytics = () => {
  const analytics = [
    {
      img: dollar,
      percentage: "+12.5%",
      value: "$0",
      title: "Total pipeline value",
    },
    {
      img: deal,
      percentage: "+8%",
      value: "0",
      title: "Active Deals",
    },
    {
      img: arrow,
      percentage: "+5.2%",
      value: "$0",
      title: "Avg deal value",
    },
    {
      img: badge,
      percentage: "+3.1%",
      value: "85%",
      title: "Conversion Rate",
    },
  ];
  return (
    <main id="analytics" className="container-fluid my-5">
      <div>
        <h2 className="main_heading analytics_head mb-5">
          Real-Time <span className="hero_head">Performance Analytics</span>
        </h2>
        <div className="row g-4">
          {analytics.map((item) => (
            <div className="col-md-3 col-sm-6 col-12">
              <div className="analytics_item">
                <div className="analytics_data">
                  <img src={item.img} alt="analytics" />
                  <p className="sub_para">{item.percentage}</p>
                </div>
                <p className="sub_para">{item.value}</p>
                <p className="sub_para">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="analytics_images mt-5">
        <img src={pipeline} alt="" />
        <img src={sales} alt="" />
      </div>
    </main>
  );
};

export default Analytics;
