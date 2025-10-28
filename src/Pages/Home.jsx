import React from "react";
import { Card as BootstrapCard } from "react-bootstrap";
import "./Home.css";
import Header from "../Components/Header.jsx";
import Footer from "../Components/Footer.jsx";

const Slide = [
  {
    id: 200,
    Slide_img: `${process.env.PUBLIC_URL}/Cosmatic.mp4`,
    title: "Personal Care Formulation",
  },
  {
    id: 201,
    Slide_img: `${process.env.PUBLIC_URL}/Product Formulation.mp4`,
    title: "Therapeutic Formulation",
  },
  {
    id: 202,
    Slide_img: `${process.env.PUBLIC_URL}/Untitled design.mp4`,
    title: "Nutraceutical Science",
  },
  // {
  //   id: 203,
  //   Slide_img: `${process.env.PUBLIC_URL}/Untitled design (1).mp4`,
  //   title: "Export and Import",
  // },
];

const Mentor = [
  { id: 300, Mentor_img: "Mentor.png",Mentor_Name:"John" },
  { id: 301, Mentor_img: "Mentor.png",Mentor_Name:"John" },
  { id: 302, Mentor_img: "Mentor.png",Mentor_Name:"John" },
  { id: 303, Mentor_img: "Mentor.png",Mentor_Name:"John" },
 
];

const testimony = [
  {
    id: 1,
    student_img: "logo512.png",
    review:
      "All of this text is editable. Simply click anywhere in the paragraph or heading text and start typing. You can copy and paste your own content to see what it looks like with these font combinations.",
  },
  {
    id: 2,
    student_img: "logo512.png",
    review:
      "All of this text is editable. Simply click anywhere in the paragraph or heading text and start typing. You can copy and paste your own content to see what it looks like with these font combinations.",
  },
  {
    id: 3,
    student_img: "logo512.png",
    review:
      "All of this text is editable. Simply click anywhere in the paragraph or heading text and start typing. You can copy and paste your own content to see what it looks like with these font combinations.",
  },
  {
    id: 4,
    student_img: "logo512.png",
    review:
      "All of this text is editable. Simply click anywhere in the paragraph or heading text and start typing. You can copy and paste your own content to see what it looks like with these font combinations.",
  },
];

const Home = () => {
  return (
    <>
      <Header />

      {/* ✅ Hero Section */}
      <div className="home-content">
        <img src="Aika12345.png" alt="group-img" />
      </div>

      {/* ✅ Our Track Section */}
      <h1 className="section-title">Our Track</h1>
      <div className="scroll-container">
        {Slide.map((item) => (
          <BootstrapCard key={item.id} className="custom-card">
            <div className="media-container">
              {item.Slide_img.endsWith(".mp4") ? (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  src={item.Slide_img}
                  className="media"
                />
              ) : (
                <BootstrapCard.Img
                  variant="top"
                  src={item.Slide_img}
                  alt={`Slide ${item.id}`}
                  className="media"
                />
              )}
              <div className="overlay">
                <p className="overlay-title">{item.title}</p>
              </div>
            </div>
          </BootstrapCard>
        ))}
      </div>

      {/* ✅ Premium Section */}
      <div className="Premium">
        <img className="teach" src="Teen.png" alt="Trainer" />
        <div className="premium-text">
          <h1 id="Head">Start Investing Your Career with AIKA.</h1>
          <p className="Content">
            Step into the next era of beauty where nature meets innovation. From
            sustainable sourcing to green chemistry, clean-label formulation,
            and regulatory compliance — future-ready professionals in herbal
            cosmetics.
          </p>

          <div className="cards-container">
            <div className="cards-slider">
              {[
                "AICTE.png",
                "iso.png",
                "Skill.png",
                "Nan.png",
                "AICTE.png",
                "iso.png",
                "Skill.png",
                "Nan.png",
              ].map((img, index) => (
                <div className="custom-card1" key={index}>
                  <img src={img} alt={`Slide ${index + 1}`} className="card-image" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Mentor Section */}
      <div className="Mentor">
        <h1>Our Mentors</h1>
        <div className="mentor-scroll">
          {Mentor.map((item) => (
            <BootstrapCard key={item.id} className="mentor-card">
              <BootstrapCard.Img
                variant="top"
                src={item.Mentor_img}
                alt="Mentor"
                className="mentor-img"
              />
              <h5 className="mentor-name">{item.Mentor_Name}</h5>
            </BootstrapCard>
          ))}
        </div>
      </div>

      {/* ✅ Testimonial Section */}
      <div className="testimony">
        <h1>What Our Students Say</h1>
        <div className="testimony-scroll">
          {[...testimony, ...testimony].map((item, index) => (
            <BootstrapCard key={index} className="testimony-card">
              <BootstrapCard.Img
                variant="top"
                src={item.student_img}
                className="student-img"
                alt="Student"
              />
              <BootstrapCard.Body>
                <p className="review-text">{item.review}</p>
              </BootstrapCard.Body>
            </BootstrapCard>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;