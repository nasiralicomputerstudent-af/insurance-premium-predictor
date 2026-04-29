import { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    age: "",
    weight: "",
    height: "",
    income_lpa: "",
    smoker: false,
    city: "",
    occupation: "student"
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const occupations = [
    "retired",
    "freelancer",
    "student",
    "government_job",
    "business_owner",
    "unemployed",
    "private_job"
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          age: Number(form.age),
          weight: Number(form.weight),
          height: Number(form.height),
          income_lpa: Number(form.income_lpa),
          smoker: form.smoker,
          city: form.city,
          occupation: form.occupation
        })
      });

      const data = await res.json();
      setResult(data.Response);
    } catch (err) {
      alert("Error connecting to backend");
    }

    setLoading(false);
  };
  console.log(result);

  return (
    <div className="app">
      <div className="glass-card">
        <h1>Insurance Premium Predictor</h1>

        <div className="grid">
          <input name="age" placeholder="Age" onChange={handleChange} />
          <input name="weight" placeholder="Weight (kg)" onChange={handleChange} />
          <input name="height" placeholder="Height (m)" onChange={handleChange} />
          <input name="income_lpa" placeholder="Income (LPA)" onChange={handleChange} />
          <input name="city" placeholder="City" onChange={handleChange} />

          <select name="occupation" onChange={handleChange}>
            {occupations.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>

          <label className="checkbox">
            <input
              type="checkbox"
              name="smoker"
              checked={form.smoker}
              onChange={handleChange}
            />
            Smoker
          </label>
        </div>

        <button onClick={handleSubmit}>
          {loading ? "Predicting..." : "Predict Premium"}
        </button>

       {result && (
  <div className="result">
    <h3>Prediction Result</h3>

    <div className="result-card">
      <div className="result-item">
        <span className="label">Predicted Category</span>
        <span className="value category">
          {result.predicted_category}
        </span>
      </div>

      <div className="result-item">
        <span className="label">Confidence Score</span>
        <span className="value confidence">
          {(result.confidence * 100).toFixed(2)}%
        </span>
      </div>

      <div className="probability-section">
        <h4>Class Probabilities</h4>

        {Object.entries(result.class_probabilities).map(([key, value]) => (
          <div className="probability-row" key={key}>
            <span>{key}</span>

            <div className="bar-container">
              <div
                className="bar-fill"
                style={{ width: `${value * 100}%` }}
              ></div>
            </div>

            <span>{(value * 100).toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </div>
  </div>
)}
      </div>
    </div>
  );
}

export default App;