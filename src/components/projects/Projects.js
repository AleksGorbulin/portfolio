// import React, { Component } from "react";
// import "./Projects.css";
// import { render } from "@testing-library/react";
// import AOS from "aos";
// import "aos/dist/aos.css";

// class Projects extends Component {
//   constructor(props) {
//     super(props);
//     let projTopIndent = "";
//     let projBottomIndent = "";
//   }
//   componentDidMount() {
//     window.addEventListener("load", this.childFunction.bind(this));
//     AOS.init({
//       duration: 1000
//     })
//   }

//   // Remove the event listener when the component is unmount.
//   componentWillUnmount() {
//   }
//   // Return value to Parent component with TOP and BOTTOM values
//   childFunction = (e) => {
//     e.preventDefault();
//     this.props.functionCallFromParentForProject(this.projTopIndent, this.projBottomIndent);
//     console.log('PROJECTS TOP ' + this.projTopIndent);
//   }
//   render() {
//     return (
//       <section className="section-projects" id="section-projects"
//         ref={el => {
//           if (!el) return;
//           let nextValue = JSON.stringify(el.getBoundingClientRect());
//           this.projTopIndent = JSON.parse(nextValue)['top'];
//           this.projBottomIndent = JSON.parse(nextValue)['bottom'];
//         }
//         }
//       >
//         <div className="row">
//           <div className="col-1-of-3">
//             <div className="card" data-aos='fade-up'>
//               <div className="card__side card__side--front">
//                 <div className="card__picture card__picture--1">&nbsp;</div>
//                 <h4 className="card__heading">
//                   <span className="card__heading-span card__heading-span--1">
//                     Clean up my house
//                   </span>
//                 </h4>
//                 <div className="card__details">
//                   <ul>
//                     <li>MVC architecture</li>
//                     <li>HTML</li>
//                     <li>Vanila JS</li>
//                     <li>MySQL</li>
//                   </ul>
//                 </div>
//               </div>
//               <div className="card__side card__side--back card__side--back-1">
//                 <div className="card__cta">
//                   <div className="card__price-box">
//                     <p className="card__price-only">
//                       This website is for a cleaning company. It's build using
//                       HTML, SASS, JS, MVC, PHP, RangeSlider polyfill. The
//                       website has the ability for quick reorder, personal
//                       cabinet, collect points.
//                     </p>
//                   </div>
//                   <div className="btnGroup">
//                   <a
//                     href="http://www.cleanupmyhouse.com"
//                     className="btn btn--white btn--project"
//                     target="_blank"
//                   >
//                     go to project
//                   </a>
//                   <a
//                     href="https://github.com/alexgorbulin/cleanupmyhouse1"
//                     className="gitButton"
//                     target="_blank"
//                   >
//                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512"><path fill="#ffffff" d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"/></svg>
//                     git
//                   </a>
//                   </div>

//                 </div>
//               </div>
//             </div>
//           </div>
//           <div className="col-1-of-3">
//             <div className="card" data-aos='fade-up'>
//               <div className="card__side card__side--front">
//                 <div className="card__picture card__picture--7">&nbsp;</div>
//                 <h4 className="card__heading">
//                   <span className="card__heading-span card__heading-span--3">
//                     Angular CRM
//                   </span>
//                 </h4>
//                 <div className="card__details">
//                   <ul>
//                     <li>Angular</li>
//                     <li>Bootstrap</li>
//                     <li>Node</li>
//                     <li>CSS</li>
//                   </ul>
//                 </div>
//               </div>
//               <div className="card__side card__side--back card__side--back-3">
//                 <div className="card__cta">
//                   <div className="card__price-box">
//                     <p className="card__price-only">
//                      This is a CRM for repair company with ability to add,
//                      delete, change information. Add pictures. The CRM automatically changes the 
//                      job status when all parts are received.
//                     </p>
//                   </div>
//                   <div className="btnGroup">
//                   <a
//                     href="https://crmangular-1bbf9.web.app"
//                     className="btn btn--white btn--project"
//                     target="_blank"
//                   >
//                     Go to project
//                   </a>
//                   <a
//                     href="https://github.com/AleksGorbulin/AngularCRM"
//                     className="gitButton"
//                     target="_blank"
//                   >
//                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512"><path fill="#ffffff" d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"/></svg>
//                     git
//                   </a>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div className="col-1-of-3">
//             <div className="card" data-aos='fade-up'>
//               <div className="card__side card__side--front">
//                 <div className="card__picture card__picture--3">&nbsp;</div>
//                 <h4 className="card__heading">
//                   <span className="card__heading-span card__heading-span--3">
//                     Appliance repair
//                   </span>
//                 </h4>
//                 <div className="card__details">
//                   <ul>
//                     <li>HTML</li>
//                     <li>PHP</li>
//                     <li>Bootstrap</li>
//                     <li>PHP Mailer</li>
//                   </ul>
//                 </div>
//               </div>
//               <div className="card__side card__side--back card__side--back-3">
//                 <div className="card__cta">
//                   <div className="card__price-box">
//                     <p className="card__price-only">
//                     This is a website for an appliance repair company.
//                      There is a contact form and a call to action button.
//                       In the mobile version of this website call to action 
//                       is always stuck at the bottom so that users can call
//                        the business.
//                     </p>
//                   </div>
//                   <div className="btnGroup">
//                   <a
//                     href="https://rescuemyappliances.com"
//                     className="btn btn--white btn--project"
//                     target="_blank"
//                   >
//                     Go to project
//                   </a>
//                   <a
//                     href="https://github.com/AleksGorbulin/rescueMyAppliances"
//                     className="gitButton"
//                     target="_blank"
//                   >
//                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512"><path  fill="#ffffff" d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"/></svg>
//                     git
//                   </a>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//           </div> 
//         {/* end of first row */}
        
//           {/* second row start */}
//           <div className="row">
//           <div className="col-1-of-3">
//             <div className="card" data-aos='fade-up'>
//               <div className="card__side card__side--front">
//                 <div className="card__picture card__picture--5">&nbsp;</div>
//                 <h4 className="card__heading">
//                   <span className="card__heading-span card__heading-span--3">
//                     eCommerce nutritions
//                   </span>
//                 </h4>
//                 <div className="card__details">
//                   <ul>
//                     <li>PHP</li>
//                     <li>CSS</li>
//                     <li>PayPal</li>
//                     <li>JQuery</li>
//                   </ul>
//                 </div>
//               </div>
//               <div className="card__side card__side--back card__side--back-3">
//                 <div className="card__cta">
//                   <div className="card__price-box">
//                     <p className="card__price-only">
//                     This is a website for an online nutrition store.
//                      The customer can add the item to the cart, edit the quantity,
//                      and delete it from the cart. There is the ability to search and categorize 
//                      things. The customer is purchasing through PayPal.
//                     </p>
//                   </div>
//                   <div className="btnGroup">
//                   <a
//                     href="http://agorbulin.com/projects/eCommerce/php/index.php"
//                     className="btn btn--white btn--project"
//                     target="_blank"
//                   >
//                     Go to project
//                   </a>
//                   <a
//                     href="https://github.com/AleksGorbulin/superGym"
//                     className="gitButton"
//                     target="_blank"
//                   >
//                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512"><path  fill="#ffffff" d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"/></svg>
//                     git
//                   </a>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div className="col-1-of-3">
//             <div className="card" data-aos='fade-up'>
//               <div className="card__side card__side--front">
//                 <div className="card__picture card__picture--4">&nbsp;</div>
//                 <h4 className="card__heading">
//                   <span className="card__heading-span card__heading-span--3">
//                     Appliance repair
//                   </span>
//                 </h4>
//                 <div className="card__details">
//                   <ul>
//                     <li>Wordpress</li>
//                     <li>Elementor</li>
//                     <li>CSS</li>
//                     <li>PHP</li>
//                   </ul>
//                 </div>
//               </div>
//               <div className="card__side card__side--back card__side--back-3">
//                 <div className="card__cta">
//                   <div className="card__price-box">
//                     <p className="card__price-only">
//                      This is a website for an appliance repair company.
//                      There is a contact form and a call to action button.
//                       This website is built with WordPress and Elementor 
//                       plugins.
//                     </p>
//                   </div>
//                   <div className="btnGroup">
//                   <a
//                     href="http://agorbulin.com/projects/wordpress/rescuemyappliances/"
//                     className="btn btn--white btn--project"
//                     target="_blank"
//                   >
//                     Go to project
//                   </a>
//                   {/* <a
//                     href="(onclick)=return"
//                     className="gitButton"
//                     target="_blank"
                    
//                   >
//                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512"><path fill="#ffffff" d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"/></svg>
//                     git
//                   </a> */}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div className="col-1-of-3">
//             <div className="card" data-aos='fade-up'>
//               <div className="card__side card__side--front">
//                 <div className="card__picture card__picture--6">&nbsp;</div>
//                 <h4 className="card__heading">
//                   <span className="card__heading-span card__heading-span--3">
//                     music album finder
//                   </span>
//                 </h4>
//                 <div className="card__details">
//                   <ul>
//                     <li>Angular</li>
//                     <li>CSS</li>
//                     <li>API</li>
//                     <li>Bootstrap</li>
//                   </ul>
//                 </div>
//               </div>
//               <div className="card__side card__side--back card__side--back-3">
//                 <div className="card__cta">
//                   <div className="card__price-box">
//                     <p className="card__price-only">
//                     This is a simple app for finding music albums by 
//                     artist name. It uses external API www.theaudiodb.com 
//                     Your results will be the name of the album with pictures of the 
//                     album sorted by year.
                    
//                     </p>
//                   </div>
//                   <div className="btnGroup">
//                   <a
//                     href="https://artistalbumfinder.web.app"
//                     className="btn btn--white btn--project"
//                     target="_blank"
//                   >
//                     Go to project
//                   </a>
//                   <a
//                     href="https://github.com/AleksGorbulin/albumFinderAPI"
//                     className="gitButton"
//                     target="_blank"
//                   >
//                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512"><path  fill="#ffffff" d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"/></svg>
//                     git
//                   </a>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//                   {/* third row start */}
//                   <div className="row">
//                   <div className="col-1-of-3">
//             <div className="card" data-aos='fade-up'>
//               <div className="card__side card__side--front">
//                 <div className="card__picture card__picture--2">&nbsp;</div>
//                 <h4 className="card__heading">
//                   <span className="card__heading-span card__heading-span--2">
//                     Pizza Food Truck
//                   </span>
//                 </h4>
//                 <div className="card__details">
//                   <ul>
//                     <li>HTML</li>
//                     <li>CSS</li>
//                     <li>Vanila JS</li>
//                     <li>JQuery</li>
//                   </ul>
//                 </div>
//               </div>
//               <div className="card__side card__side--back card__side--back-2">
//                 <div className="card__cta">
//                   <div className="card__price-box">
//                     <p className="card__price-only">
//                       This website is for the Food Truck company. The website is
//                       build using HTML, CSS, JQuery, and PHP. It has a simple
//                       back end solution for owners to update their calendar
//                       locations. The calendar helps people to find truck in
//                       different day.
//                     </p>
//                   </div>
//                   <div className="btnGroup">
//                   <a
//                     href="/projects/pizzapazza/index.html"
//                     className="btn btn--white  btn--project"
//                     target="_blank"
//                   >
//                     Go to project
//                   </a>
//                   <a
//                     href="https://github.com/AleksGorbulin/pizzaPazza"
//                     className="gitButton"
//                     target="_blank"
//                   >
//                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512"><path  fill="#ffffff" d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"/></svg>
//                     git
//                   </a>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//           </div>
//       </section>
//     );
//   }
// }
// export default Projects;






import React, { Component } from "react";
import "./Projects.css";
import AOS from "aos";
import "aos/dist/aos.css";

class Projects extends Component {
  constructor(props) {
    super(props);
    // store bounds to report to parent
    this.projTopIndent = 0;
    this.projBottomIndent = 0;

    this.sectionRef = null;
    this.state = {
      projects: [],
      loading: true,
      error: ""
    };
  }

  componentDidMount() {
    // Init AOS
    AOS.init({ duration: 1000 });

    // Fetch projects.json from /public (works in dev & prod with homepage)
    const url = `${process.env.PUBLIC_URL || ""}json/projects.json`;
    fetch(url, { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        this.setState({ projects: Array.isArray(data) ? data : [], loading: false }, () => {
          // after first render with data, report bounds once
          this.reportBounds();
        });
      })
      .catch(() => {
        this.setState({
          error: "Failed to load projects. Please try again later.",
          loading: false
        });
      });

    // keep parent updated when page moves
    window.addEventListener("resize", this.reportBounds);
    window.addEventListener("scroll", this.reportBounds, { passive: true });
  }

  componentWillUnmount() {
    window.removeEventListener("resize", this.reportBounds);
    window.removeEventListener("scroll", this.reportBounds);
  }

  // Report TOP and BOTTOM to parent
  reportBounds = () => {
    const el = this.sectionRef;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    this.projTopIndent = rect.top;
    this.projBottomIndent = rect.bottom;
    if (typeof this.props.functionCallFromParentForProject === "function") {
      this.props.functionCallFromParentForProject(this.projTopIndent, this.projBottomIndent);
    }
  };

  setSectionRef = (el) => {
    this.sectionRef = el;
    // also capture initial bounds as soon as we have a node
    if (el) this.reportBounds();
  };

  renderCard = (p) => {
    return (
      <div className="col-1-of-3" key={p.id || p.title}>
        <div className="card" data-aos={p.aos || "fade-up"}>
          <div className="card__side card__side--front">
            <div className={`card__picture ${p.imageClass || ""}`}>&nbsp;</div>
            <h4 className="card__heading">
              <span className={`card__heading-span ${p.frontSpanClass || "card__heading-span--3"}`}>
                {p.title}
              </span>
            </h4>
            <div className="card__details">
              <ul>
                {(p.tech || []).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className={`card__side card__side--back ${p.backSideClass || "card__side--back-3"}`}>
            <div className="card__cta">
              <div className="card__price-box">
                <p className="card__price-only">{p.description}</p>
              </div>
              <div className="btnGroup">
                {p.demoUrl && (
                  <a
                    href={p.demoUrl}
                    className="btn btn--white btn--project"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {p.buttonText || "Go to project"}
                  </a>
                )}
                {p.repoUrl && (
                  <a
                    href={p.repoUrl}
                    className="gitButton"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {/* simple text is fine; keep your SVG if you want */}
                    git
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

render() {
  const { loading, error, projects } = this.state;

  // Break projects into chunks of 3
  const rows = [];
  for (let i = 0; i < projects.length; i += 3) {
    rows.push(projects.slice(i, i + 3));
  }

  return (
    <section
      className="section-projects"
      id="section-projects"
      ref={this.setSectionRef}
    >
      {loading && <p>Loading projects…</p>}
      {!loading && error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <>
          {rows.map((row, rowIndex) => (
            <div className="row" key={rowIndex}>
              {row.map(this.renderCard)}
            </div>
          ))}
        </>
      )}
    </section>
  );
}

}

export default Projects;
