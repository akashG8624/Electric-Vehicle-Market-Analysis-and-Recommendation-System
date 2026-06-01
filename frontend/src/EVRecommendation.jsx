import React, { useState } from "react";
import axios from "axios";
import "./animations.css";

function EVRecommendation() {

const [formData, setFormData] = useState({
year: "",
price_usd: "",
range_miles: "",
battery_capacity_kwh: "",
});

const [loading, setLoading] = useState(false);
const [result, setResult] = useState(null);

const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]: e.target.value,
});
};

const handleSubmit = async (e) => {
e.preventDefault();


setLoading(true);

try {

  const payload = {
    year: Number(formData.year),
    price_usd: Number(formData.price_usd),
    range_miles: Number(formData.range_miles),
    battery_capacity_kwh: Number(
      formData.battery_capacity_kwh
    ),
  };

  const response = await axios.post(
    "http://127.0.0.1:8000/api/predict/",
    payload
  );

  setResult(response.data);

} catch (error) {
  console.error("API Error:", error);
  alert("Failed to fetch recommendations");
} finally {
  setLoading(false);
}


};

return ( <div className="main-container">


  <h1 className="page-title">
    ⚡ EV Recommendation System
  </h1>

  <div className="form-card">

    <form onSubmit={handleSubmit}>

      <div className="input-grid">

        <input
          type="number"
          name="year"
          placeholder="Year"
          className="input-field"
          value={formData.year}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price_usd"
          placeholder="Price"
          className="input-field"
          value={formData.price_usd}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="range_miles"
          placeholder="Range Miles"
          className="input-field"
          value={formData.range_miles}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="battery_capacity_kwh"
          placeholder="Battery Capacity"
          className="input-field"
          value={formData.battery_capacity_kwh}
          onChange={handleChange}
          required
        />

      </div>

      <button
        type="submit"
        className="submit-btn"
      >
        Get Recommendation
      </button>

    </form>

  </div>

  {loading && (
    <div className="loader-wrapper">
      <div className="loader"></div>
    </div>
  )}

  {result && (

    <>
      <div className="recommend-card">

        <h2 className="recommend-title">
          ⭐ Recommended EV
        </h2>

        <h3>
          {result.recommended_car?.brand}
          {" "}
          {result.recommended_car?.model}
        </h3>

        <div className="recommend-details">

          <div>
            <strong>Year</strong>
            <p>
              {result.recommended_car?.year}
            </p>
          </div>

          <div>
            <strong>Price</strong>
            <p>
              $
              {result.recommended_car?.price_usd}
            </p>
          </div>

          <div>
            <strong>Range</strong>
            <p>
              {result.recommended_car?.range_miles}
            </p>
          </div>

          <div>
            <strong>Battery</strong>
            <p>
              {result.recommended_car?.battery_capacity_kwh}
            </p>
          </div>

          <div>
            <strong>Rating</strong>
            <p>
              ⭐
              {result.recommended_car?.customer_rating}
            </p>
          </div>

        </div>

      </div>

      <h2
        style={{
          color: "#fff",
          textAlign: "center",
          marginTop: "40px",
          marginBottom: "20px"
        }}
      >
        Top 5 Similar EVs
      </h2>

      <div className="ev-grid">

        {result.similar_cars?.map(
          (car, index) => (

            <div
              key={index}
              className="ev-card"
            >

              <h3>
                {car.brand}
                {" "}
                {car.model}
              </h3>

              <p>
                📅 Year:
                {" "}
                {car.year}
              </p>

              <p>
                💲 Price:
                {" "}
                $
                {car.price_usd}
              </p>

              <p>
                🛣 Range:
                {" "}
                {car.range_miles}
              </p>

              <p>
                🔋 Battery:
                {" "}
                {car.battery_capacity_kwh}
              </p>

              <p>
                ⭐ Rating:
                {" "}
                {car.customer_rating}
              </p>

            </div>
          )
        )}

      </div>

    </>
  )}

</div>

);
}

export default EVRecommendation;
