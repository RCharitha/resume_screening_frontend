import { useState } from "react";
import API from "../services/api";

import PredictionCard from "./PredictionCard";
import SkillsCard from "./SkillsCard";
import ScoreCard from "./ScoreCard";
import SuggestionsCard from "./SuggestionsCard";

function UploadCard() {

    const [file, setFile] = useState(null);

    const [prediction, setPrediction] = useState("");

    const [skills, setSkills] = useState([]);

    const [loading, setLoading] = useState(false);
    const [score, setScore] = useState(0);

const [suggestions, setSuggestions] = useState([]);

    const handleFileChange = (e) => {

        setFile(e.target.files[0]);

    };

    const handleUpload = async () => {
        console.log("Button Clicked");

        if (!file) {

            alert("Please select a PDF");

            return;

        }

        const formData = new FormData();

        formData.append("resume", file);

        try {

            setLoading(true);

            const response = await API.post("/predict", formData);
            setScore(response.data.resume_score);

setSuggestions(response.data.suggestions);

            setPrediction(response.data.prediction);

            setSkills(response.data.skills);

        }

        catch (error) {

            console.log(error);

            alert("Upload Failed");

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="upload-card">

            <h2>Upload Resume</h2>

            <p>Select your PDF resume.</p>

            <input

                type="file"

                accept=".pdf"

                onChange={handleFileChange}

            />

            <br />

            <button onClick={handleUpload}>

                {loading ? "Analyzing..." : "Analyze Resume"}

            </button>

            {score > 0 && (
    <ScoreCard score={score} />
)}

{prediction && (
    <PredictionCard prediction={prediction} />
)}

{skills.length > 0 && (
    <SkillsCard skills={skills} />
)}

{suggestions.length > 0 && (
    <SuggestionsCard suggestions={suggestions} />
)}

        </div>

    );

}

export default UploadCard;