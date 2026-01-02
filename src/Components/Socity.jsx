import React, { useState } from "react";
import { Link } from "react-router-dom";

const Socity = () => {
  const [marks, setMarks] = useState({
    math: 0,
    khmer: 0,
    physics: 0,
    chemistry: 0,
    biology: 0,
    history: 0,
    english: 0, // store normally
  });

  const [total, setTotal] = useState(0);
  const [avg, setAvg] = useState(0);
  const [grade, setGrade] = useState("");

  const handleChange = (e) => {
    setMarks({
      ...marks,
      [e.target.name]: Number(e.target.value),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const {
      math,
      khmer,
      physics,
      chemistry,
      biology,
      history,
      english,
    } = marks;

    // ✅ English divided by 2
    const sum =
      math +
      khmer +
      physics +
      chemistry +
      biology +
      history +
      english / 2;

    setTotal(sum);

    if (sum >= 427 && sum <= 475) setGrade("A");
    else if (sum >= 380) setGrade("B");
    else if (sum >= 332) setGrade("C");
    else if (sum >= 285) setGrade("D");
    else if (sum >= 237) setGrade("E");
    else setGrade("F");
  };

  return (
    <div>
      <Link to="/" className="btn btn-primary mt-3 ms-3">
        Back
      </Link>

      <div className="container mt-3">
        <h2>វិទ្យាសាស្រ្ត សង្គម</h2>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">គណិតវិទ្យា</label>
              <input
                type="number"
                name="math"
                className="form-control"
                max={75}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">អក្សរសាស្រ្តខ្មែរ</label>
              <input
                type="number"
                name="khmer"
                className="form-control"
                max={125}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">ភូមិវិទ្យា</label>
              <input
                type="number"
                name="physics"
                className="form-control"
                max={75}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">ប្រវត្តិវិទ្យា</label>
              <input
                type="number"
                name="chemistry"
                className="form-control"
                max={75}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">ផែនដី និងបរិស្ថានវិទ្យា</label>
              <input
                type="number"
                name="biology"
                className="form-control"
                max={50}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">សីលធម៌ ពលរដ្ឋ</label>
              <input
                type="number"
                name="history"
                className="form-control"
                max={75}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">ភាសាអង់គ្លេស</label>
              <input
                type="number"
                name="english"
                className="form-control"
                max={50}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12">
              <button className="btn btn-success">បញ្ជូន</button>
            </div>
          </div>
        </form>

        <hr />
        <p>Total: {total}</p>
        <p>Grade: {grade}</p>
      </div>
    </div>
  );
};

export default Socity;
