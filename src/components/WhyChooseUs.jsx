import quotation from "../../public/images/quotation.png";
import "../styles/whyChoose.css";
import person1 from "../../public/images/person1.png";
import person2 from "../../public/images/person2.png";

const WhyChooseUs = () => {
  const whyChooseUs = [
    {
      img: quotation,
      profile: person1,
      content:
        "This CRM has completely transformed our sales process. We closed 40% more deals in the first quarter after implementation.",
      name: "Michael Chen",
      company: "TechStart Inc.",
    },
    {
      img: quotation,
      profile: person2,
      content:
        "The analytics features are incredible. We can now forecast revenue accurately and make data-driven decisions with confidence.",
      name: "Emily Rodriguez",
      company: "Growth Ventures",
    },
    {
      img: quotation,
      profile: person1,
      content:
        "Best CRM investment we ever made. The team adoption was seamless, and we saw ROI within the first month.",
      name: "David Thompson",
      company: "Enterprise Solutions",
    },
  ];
  return (
    <main id="testimonial" className="container-fluid mb-5">
      <div>
        <h2 className="main_heading whyChoose_head">
          Trusted by <span className="hero_head">Sales Leaders</span>
        </h2>
        <p className="para text-center mb-5">
          See how companies are transforming their sales operations with our CRM
        </p>
      </div>
      <div className="row">
        {whyChooseUs.map((item) => (
          <div className="col-md-4 col-sm-12 why_choose_item_list">
            <div className="why_choose_item p-4">
              <img src={quotation} alt="" />
              <p className="sub_para">{item.content}</p>
              <div className="why_choose_profile">
                <img src={item.profile} alt="" />
                <div>
                  <p className="para">{item.name}</p>
                  <p className="sub_para">{item.company}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default WhyChooseUs;
