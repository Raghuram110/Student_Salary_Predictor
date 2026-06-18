const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/predict", async (req, res) => {

    try {

        const { cgpa, iq, experience } = req.body;

        const response = await axios.post(
            "http://localhost:5000/predict",
            {
                cgpa,
                iq,
                experience
            }
        );

        res.json(response.data);

    } catch (error) {

        res.status(500).json({
            message: "Prediction Failed"
        });

    }

});

app.listen(3000, () => {
    console.log("Express Server Running on Port 3000");
});