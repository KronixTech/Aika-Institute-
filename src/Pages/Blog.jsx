import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Modal,
  Form,
} from "react-bootstrap";
import Header from "../Components/Header.jsx";
import Footer from "../Components/Footer.jsx";
import "./Blog.css";

const Blog = () => {
  const Data = [
    {
      id: 100,
      video_link: "Perfume.mp4",
      title: "Perfume Manufacturing",
      blog:
        "Creating a signature fragrance involves learning about essential oils, aroma blends, and base notes. You can start by experimenting with small batches using natural extracts and fixatives.",
    },
    {
      id: 101,
      video_link: "Serum.mp4",
      title: "Serum Manufacturing",
      blog:
        "Serums are among the most in-demand skincare products. A cosmetic formulator for serums focuses on combining active ingredients like Vitamin C, Hyaluronic Acid, and Retinol.",
    },
    {
      id: 102,
      video_link: "Soap.mp4",
      title: "Glycerine Soap Base Making",
      blog:
        "Learning glycerine soap base making allows you to create transparent, moisturizing soaps enriched with essential oils and natural colors.",
    },
    {
      id: 103,
      video_link: "Tea.mp4",
      title: "Herbal Tea / Artisan Tea Preparation",
      blog:
        "A cosmetic formulator can also explore herbal tea manufacturing — blending botanicals like chamomile, tulsi, rose petals, and lemongrass.",
    },
    {
      id: 104,
      video_link: "Tablet.mp4",
      title: "Nutraceutical Capsules & Tablets Preparation",
      blog:
        "If you’re interested in nutraceutical formulation, you can create capsules, tablets, or powders that support beauty from within.",
    },
    {
      id: 105,
      video_link: "Paingel.mp4",
      title: "Pain Relief Products (Balm, Oil, Ointment, Gel)",
      blog:
        "Another profitable segment for formulators includes pain relief balms, oils, ointments, and gels made from camphor, eucalyptus oil, and menthol.",
    },
    {
      id: 106,
      video_link: "Loation.mp4",
      title: "Cream, Lotion & Scrub Base Making",
      blog:
        "Learning base formulation for creams, lotions, and scrubs helps you design custom skincare products.",
    },
    {
      id: 107,
      video_link: "Sampo.mp4",
      title: "Shampoo & Conditioner Making",
      blog:
        "Haircare formulation involves balancing surfactants, conditioners, and natural additives.",
    },
    {
      id: 108,
      video_link: "Facewash.mp4",
      title: "Face Wash & Body Wash Making",
      blog:
        "These cleansing products are the foundation of every skincare routine.",
    },
    {
      id: 109,
      video_link: "Cosmatic.mp4",
      title: "How to Become a Cosmetic Formulator",
      blog:
        "A cosmetic formulator creates and tests skincare, haircare, and personal care products like creams, shampoos, perfumes, and balms.",
    },
  ];

  const [show, setShow] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");

  const handleClose = () => setShow(false);
  const handleShow = (courseTitle) => {
    setSelectedCourse(courseTitle);
    setShow(true);
  };

  return (
    <>
      <Header />

      <Container className="blog-container">
        <div className="text-center mb-5">
          <h1 className="blog-title">Culture.</h1>
          <p className="blog-subtitle">
            The latest and best formulation tutorials curated by our experts.
          </p>
        </div>

        {/* ✅ Cards */}
        <Row className="justify-content-center">
          {Data.map((item) => (
            <Col
              key={item.id}
              xs={12}
              sm={12}
              md={6}
              lg={4}
              className="d-flex justify-content-center mb-5"
            >
              <Card className="custom-blog-card">
                <div className="video-section">
                  <video
                    src={item.video_link}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="blog-video"
                  />
                </div>

                <Card.Body className="blog-card-body">
                  <Card.Title className="blog-card-title">
                    {item.title}
                  </Card.Title>
                  <Card.Text className="blog-card-text">{item.blog}</Card.Text>

                  <div className="read-more">
                    <small className="post-date">
                      Posted Today · #FORMULATION
                    </small>
                    <Button
                      className="enroll-btn"
                      onClick={() => handleShow(item.title)}
                    >
                      Enroll
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* ✅ Single Modal (fixed) */}
      <Modal
        show={show}
        onHide={handleClose}
        centered
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Enroll for {selectedCourse}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control type="text" placeholder="Enter your name" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="Enter your email" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Mobile Number</Form.Label>
              <Form.Control type="tel" placeholder="Enter your mobile number" />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="primary"
            onClick={() => {
              alert(`Enrollment submitted for ${selectedCourse}`);
              handleClose();
            }}
          >
            Submit
          </Button>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
        </Modal.Footer>
      </Modal>

      <Footer />
    </>
  );
};

export default Blog;
