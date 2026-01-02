import React, { useState, useEffect } from "react";
import Slide1 from "../image/Slide1.png";
import Slide2 from "../image/Slide2.png"
import { Link } from "react-router-dom";

const Homepage = () => {
  const targetDate = new Date("2026-08-10T00:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState(targetDate - new Date().getTime());

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      setTimeLeft(targetDate - now);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (timeLeft <= 0) {
    return <h2>🎉 Time reached!</h2>;
  }

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  return (
    <>
      {/* Header */}
      <div className="Home shadow rounded container d-flex justify-content-between align-items-center p-3">
        <div className="name">
          <h2 className="name-bacii text-dark fw-bold">KWI BACII 2026</h2>
        </div>

        <div className="btn-button d-flex gap-3">
          <Link to={'/science'}><button className="btn fs-5 fs-sm-4 fs-md-3 fs-lg-2 btn-text btn-info text-light py-2 px-5">វិទ្យាសាស្រ្ត</button></Link>
          <Link to={'/scienceAndSocity'}><button className="btn fs-5 btn-text btn-info text-light py-2 px-5">វិទ្យាសាស្រ្ត​ សង្គម</button></Link>
          <button className="btn fs-5 btn-text btn-info text-light py-2 px-5">
            វិញ្ញាសារ
          </button>
        </div>
      </div>

      {/* Countdown */}
      <div className="Countdown text-center bg-gray-100 rounded-lg">
        <h2 className="date-exam freehand-regular font-bold">
          សម័យប្រលង ១០ សីហា ២០២៦
        </h2>
        <div className="fs-4">
            <p className="fw-bold">ពេលវេលាមិនចាំអ្នកទេ</p>
          {days}d : {hours}h : {minutes}m : {seconds}s
        </div>
      </div>

      {/* Carousel */}
      <div className="benner container rounded-lg overflow-hidden">
        <div className="benner-bar rounded-lg overflow-hidden">
          <div
            id="carouselExampleInterval"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              <div className="carousel-item active" data-bs-interval="5000">
                <img
                  src={Slide1}
                  className="w-100 h-screen object-cover"
                  alt="Slide1"
                />
              </div>
              <div className="carousel-item" data-bs-interval="5000">
                <img
                  src={Slide2}
                  className="w-100 h-screen object-cover"
                  alt="Slide1"
                />
              </div>
              <div className="carousel-item" data-bs-interval="5000">
                <img
                  src='https://media.istockphoto.com/id/513487688/photo/grade-a.jpg?s=612x612&w=0&k=20&c=6cFDxnf2qYP1JFuD0nhHbXumCewgxcWpgWBGGGSHpCA='
                  className="w-100 h-screen object-cover"
                  alt="Slide1"
                />
              </div>
            </div>

            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleInterval"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleInterval"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Homepage;
