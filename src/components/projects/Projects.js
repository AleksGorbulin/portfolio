import React, { Component } from "react";
import "./Projects.css";
import { render } from "@testing-library/react";
import AOS from "aos";
import "aos/dist/aos.css";

class Projects extends Component {
  constructor(props) {
    super(props);
    let projTopIndent = "";
    let projBottomIndent = "";
  }
  componentDidMount() {
    window.addEventListener("load", this.childFunction.bind(this));
    AOS.init({
      duration: 1000
    })
  }

  // Remove the event listener when the component is unmount.
  componentWillUnmount() {
  }
  // Return value to Parent component with TOP and BOTTOM values
  childFunction = (e) => {
    e.preventDefault();
    this.props.functionCallFromParentForProject(this.projTopIndent, this.projBottomIndent);
    console.log('PROJECTS TOP ' + this.projTopIndent);
  }
  render() {
    return (
      <section className="section-projects" id="section-projects"
        ref={el => {
          if (!el) return;
          let nextValue = JSON.stringify(el.getBoundingClientRect());
          this.projTopIndent = JSON.parse(nextValue)['top'];
          this.projBottomIndent = JSON.parse(nextValue)['bottom'];
        }
        }
      >
        <div className="row">
          <div className="col-1-of-3">
            <div className="card" data-aos='fade-up'>
              <div className="card__side card__side--front">
                <div className="card__picture card__picture--1">&nbsp;</div>
                <h4 className="card__heading">
                  <span className="card__heading-span card__heading-span--1">
                    Clean up my house
                  </span>
                </h4>
                <div className="card__details">
                  <ul>
                    <li>MVC architecture</li>
                    <li>HTML</li>
                    <li>Vanila JS</li>
                    <li>MySQL</li>
                    <li>Difficulty: easy</li>
                  </ul>
                </div>
              </div>
              <div className="card__side card__side--back card__side--back-1">
                <div className="card__cta">
                  <div className="card__price-box">
                    <p className="card__price-only">
                      This website is for a cleaning company. It's build using
                      HTML, SASS, JS, MVC, PHP, RangeSlider polyfill. The
                      website has the ability for quick reorder, personal
                      cabinet, collect points.
                    </p>
                  </div>
                  <a
                    href="http://www.cleanupmyhouse.com"
                    className="btn btn--white btn--project"
                    target="_blank"
                  >
                    go to project
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="col-1-of-3">
            <div className="card" data-aos='fade-up'>
              <div className="card__side card__side--front">
                <div className="card__picture card__picture--2">&nbsp;</div>
                <h4 className="card__heading">
                  <span className="card__heading-span card__heading-span--2">
                    Pizza Food Truck
                  </span>
                </h4>
                <div className="card__details">
                  <ul>
                    <li>HTML</li>
                    <li>CSS</li>
                    <li>Vanila JS</li>
                    <li>JQuery</li>
                    <li>Difficulty: medium</li>
                  </ul>
                </div>
              </div>
              <div className="card__side card__side--back card__side--back-2">
                <div className="card__cta">
                  <div className="card__price-box">
                    <p className="card__price-only">
                      This website is for the Food Truck company. The website is
                      build using HTML, CSS, JQuery, and PHP. It has a simple
                      back end solution for owners to update their calendar
                      locations. The calendar helps people to find truck in
                      different day.
                    </p>
                  </div>
                  <a
                    href="/projects/pizzapazza/index.html"
                    className="btn btn--white btn--project"
                    target="_blank"
                  >
                    Go to project
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="col-1-of-3">
            <div className="card" data-aos='fade-up'>
              <div className="card__side card__side--front">
                <div className="card__picture card__picture--3">&nbsp;</div>
                <h4 className="card__heading">
                  <span className="card__heading-span card__heading-span--3">
                    Schedule App
                  </span>
                </h4>
                <div className="card__details">
                  <ul>
                    <li>Angular</li>
                    <li>Firebase</li>
                    <li>Bootstrap</li>
                    <li>Authorization</li>
                    <li>Difficulty: medium</li>
                  </ul>
                </div>
              </div>
              <div className="card__side card__side--back card__side--back-3">
                <div className="card__cta">
                  <div className="card__price-box">
                    <p className="card__price-only">
                      This is a task assigning app. It uses Firebase to save and
                      retrieve the data. If you log in with Admin credentials
                      you will see an additional link in the menu bar. Admin can
                      add, change, delete the task. User can only change the
                      status of task: Not touched | In progress | Done
                    </p>
                  </div>
                  <a
                    href="https://alexgorbulinportfolio.000webhostapp.com"
                    className="btn btn--white btn--project"
                    target="_blank"
                  >
                    Go to project
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
}
export default Projects;
