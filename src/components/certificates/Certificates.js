import React, { Component } from "react";
import "./Certificates.css";
import AOS from "aos";
import "aos/dist/aos.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

class Certificates extends Component {
  constructor(props) {
    super(props);
    this.state = {
      certificates: [],
      loading: true,
      error: ""
    };
    this.sectionRef = null;
  }

  componentDidMount() {
    AOS.init({ duration: 1000 });

    const url = `${process.env.PUBLIC_URL || ""}json/certificates.json`;
    fetch(url, { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        this.setState({
          certificates: Array.isArray(data) ? data : [],
          loading: false
        });
      })
      .catch(() => {
        this.setState({ error: "Failed to load certificates", loading: false });
      });
  }

  renderCard = (c) => {
    return (
      <div className="card_cert" data-aos={c.aos || "fade-up"} key={c.id}>
        <div className="card_cert_inner">
          <div className="imgBx" data-text={c.label || c.title}>
            <img src={c.image} alt={c.title} />
          </div>
          <div className="content">
            <div className="content_inner">
              <h3>{c.title}</h3>
              <p>{c.description}</p>
            </div>
          </div>
        </div>
      <a href={c.url} target="_blank" >{c.status}</a>
      </div>
    );
  };

  render() {
    const { certificates, loading, error } = this.state;

const settings = {
  arrows: true,
  dots: true,
  infinite: true,
  speed: 500,
  swipe: true,
  adaptiveHeight: false,
  mobileFirst: true,          // min-width breakpoints
  slidesToShow: 1,            // phones
  slidesToScroll: 1,
    responsive: [
    { breakpoint: 900,  settings: { slidesToShow: 1, slidesToScroll: 1 } },  // ≥768px
    { breakpoint: 1200, settings: { slidesToShow: 2, slidesToScroll: 1 } },   // ≥1200px
    { breakpoint: 16000, settings: { slidesToShow: 3, slidesToScroll: 1 } }   // ≥1200px
  ]
  // responsive: [
  //   { breakpoint: 768,  settings: { slidesToShow: 2, slidesToScroll: 1 } },  // ≥768px
  //   { breakpoint: 1200, settings: { slidesToShow: 3, slidesToScroll: 1 } }   // ≥1200px
  // ]
};

// const settings = {
//   arrows: true,
//   dots: true,
//   infinite: true,
//   speed: 500,
//   swipe: true,
//   adaptiveHeight: false,
//   mobileFirst: true,          // 👈 flips logic to min-width
//   slidesToShow: 1,            // base = phones
//   slidesToScroll: 1,
//   responsive: [
//     {
//       breakpoint: 900,        // ≥768px
//       settings: { slidesToShow: 2, slidesToScroll: 1 }
//     },
//     {
//       breakpoint: 1200,       // ≥1200px
//       settings: { slidesToShow: 3, slidesToScroll: 1 }
//     }
//   ]
// };








    return (
      <section
        className="certificates"
        id="section-certifications"
        ref={(el) => (this.sectionRef = el)}
      >
        <div className="container_cert">
          {loading && <p>Loading certificates…</p>}
          {!loading && error && <p style={{ color: "red" }}>{error}</p>}
          {!loading && !error && (
            <Slider {...settings}>
              {certificates.map((c) => this.renderCard(c))}
            </Slider>
          )}
        </div>
      </section>
    );
  }
}

export default Certificates;
