import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [cgpa,setCgpa] = useState("");
  const [iq,setIq] = useState("");
  const [experience,setExperience] = useState("");
  const [salary,setSalary] = useState("");

  const handleSubmit = async(e)=>{

    e.preventDefault();

    try{

      const response =
      await axios.post(
        "http://localhost:5000/predict",
        {
          cgpa,
          iq,
          experience
        }
      );

      setSalary(response.data.salary);

    }
    catch(error){
      console.log(error);
    }
  };

  return (

    <div className="container">

      <div className="card">

        <h1 className="title">
          Student Salary Predictor
        </h1>

        <form onSubmit={handleSubmit}>

          <input
            type="number"
            placeholder="Enter CGPA"
            value={cgpa}
            onChange={(e)=>
              setCgpa(e.target.value)
            }
          />

          <input
            type="number"
            placeholder="Enter IQ"
            value={iq}
            onChange={(e)=>
              setIq(e.target.value)
            }
          />

          <input
            type="number"
            placeholder="Enter Experience"
            value={experience}
            onChange={(e)=>
              setExperience(e.target.value)
            }
          />

          <button type="submit">
            Predict Salary
          </button>

        </form>

        <div className="result-box">

          <h3>Predicted Salary</h3>

          <h2>
            {salary
            ? `${salary} LPA`
            : "Waiting for Prediction"}
          </h2>

        </div>

      </div>

    </div>

  );
}

export default App;