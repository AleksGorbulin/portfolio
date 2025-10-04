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
      certificates: new Array(3).fill({
        title: "Loading…",
        description: "Loading certificate details…",
        image: "/images/placeholder-cert.png",
        url: "#",
        status: "Loading…"
      }),
      loading: true
    };
    this.sliderRef = null;
  }

  // reliably trigger slick to recompute slidesToShow
  forceSlickRecalc = () => {
    // try slick’s internal handler first
    if (this.sliderRef?.innerSlider?.onWindowResized) {
      this.sliderRef.innerSlider.onWindowResized();
    } else {
      // fallback: fire a resize
      window.dispatchEvent(new Event("resize"));
    }
  };

  componentDidMount() {
    AOS.init({ duration: 1000 });

    // tiny defer ensures DOM is painted before recalc
    requestAnimationFrame(() => this.forceSlickRecalc());

    const url = `${process.env.PUBLIC_URL || ""}/json/certificates.json`;
    fetch(url, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        this.setState(
          {
            certificates: Array.isArray(data) && data.length ? data : [],
            loading: false
          },
          () => {
            // recalc after data swaps in (and once more after images settle)
            this.forceSlickRecalc();
            setTimeout(this.forceSlickRecalc, 200);
          }
        );
      })
      .catch(() => {
        this.setState({ certificates: [], loading: false }, this.forceSlickRecalc);
      });

    window.addEventListener("resize", this.forceSlickRecalc);
    window.addEventListener("orientationchange", this.forceSlickRecalc);
  }

  componentWillUnmount() {
    window.removeEventListener("resize", this.forceSlickRecalc);
    window.removeEventListener("orientationchange", this.forceSlickRecalc);
  }

  renderCard = (c, i) => (
    <div className="card_cert" data-aos="fade-up" key={i}>
      <div className="card_cert_inner">
        <div className="imgBx" data-text={c.title}>
          <img src={c.image} alt={c.title} />
        </div>
        <div className="content">
          <div className="content_inner">
            <h3>{c.title}</h3>
            <p>{c.description}</p>
          </div>
        </div>
      </div>
      <a href={c.url} target="_blank" rel="noreferrer">
        {c.status}
      </a>
    </div>
  );

  render() {
    // 🔒 Your settings preserved exactly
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
        { breakpoint: 900,  settings: { slidesToShow: 1, slidesToScroll: 1 } },  // ≥900px
        { breakpoint: 1200, settings: { slidesToShow: 2, slidesToScroll: 1 } },  // ≥1200px
        { breakpoint: 16000, settings: { slidesToShow: 3, slidesToScroll: 1 } }  // ≥16000px
      ]
    };

    return (
      <section className="certificates" id="section-certifications">
        <div className="container_cert">
          <Slider ref={(c) => (this.sliderRef = c)} {...settings}>
            {this.state.certificates.map(this.renderCard)}
          </Slider>
        </div>
      </section>
    );
  }
}

export default Certificates;
