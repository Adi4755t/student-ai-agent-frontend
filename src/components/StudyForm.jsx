import { useState } from "react";
import api from "../api/api";
import Results from "./Results";
import BlockerCard from "./BlockerCard";
import RoadmapTree from "./RoadmapTree";

function StudyForm() {

    const [message, setMessage] = useState("");
    const [examDate, setExamDate] = useState("");

    const [result, setResult] = useState(null);

    const [roadmap, setRoadmap] = useState(null);

    const [loading, setLoading] = useState(false);

    const [roadmapLoading, setRoadmapLoading] = useState(false);

    async function generatePlan() {

        if (!message || !examDate) {

            alert("Please fill all fields.");

            return;

        }

        try {

            setLoading(true);

            // NEW
            setResult(null);

            setRoadmap(null);

            const response = await api.post("/chat", {

                message,

                examDate

            });

            setResult(response.data);

        }

        catch (err) {

            console.error(err);

            alert("Request failed.");

        }

        finally {

            setLoading(false);

        }

    }

    async function generateRoadmap(blocker) {

        try {

            setRoadmapLoading(true);

            const response = await api.post("/roadmap", {

                goal: result.goal,

                blocker: blocker.title

            });

            setRoadmap(response.data);

        }

        catch (err) {

            console.error(err);

            alert("Failed to generate roadmap.");

        }

        finally {

            setRoadmapLoading(false);

        }

    }

    return (

        <section className="form-section">

            <div className="form-card">

                <h2>

                    AI Student Agent

                </h2>

                <p>

                    Generate study plans or discover skill gaps for your career.

                </p>

                <input

                    type="text"

                    placeholder="Example: I want to become an AI Engineer"

                    value={message}

                    onChange={(e) => setMessage(e.target.value)}

                />

                <input

                    type="date"

                    value={examDate}

                    onChange={(e) => setExamDate(e.target.value)}

                />

                <button

                    onClick={generatePlan}

                    disabled={loading}

                >

                    {

                        loading

                            ? "AI Thinking..."

                            : "Run AI"

                    }

                </button>

            </div>

            {

                loading &&

                <div className="loading-box">

                    <div className="spinner"></div>

                    <h3>

                        AI Agents are working...

                    </h3>

                    <p>

                        Please wait while the workflow completes.

                    </p>

                </div>

            }

            {

                result?.intent === "plan" &&

                <Results

                    result={result}

                />

            }

            {

                result?.intent === "suggest" &&

                <section className="suggest-section">

                    <h2>

                        Goal

                    </h2>

                    <p className="goal-text">

                        {result.goal}

                    </p>

                    <div className="blocker-grid">

                        {

                            result.blockers.map(

                                (blocker) => (

                                    <BlockerCard

                                        key={blocker.id}

                                        blocker={blocker}

                                        onClick={() => generateRoadmap(blocker)}

                                    />

                                )

                            )

                        }

                    </div>

                </section>

            }

            {

                roadmapLoading &&

                <div className="loading-box">

                    <div className="spinner"></div>

                    <h3>

                        Building Roadmap...

                    </h3>

                    <p>

                        Creating an optimized learning path.

                    </p>

                </div>

            }

            {

                roadmap &&

                <RoadmapTree

                    roadmap={roadmap}

                />

            }

        </section>

    );

}

export default StudyForm;