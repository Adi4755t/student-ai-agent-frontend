function Features() {

    return (

        <section className="features" id="features">

            <h1>Multi-Agent Architecture</h1>

            <p>

                A LangGraph-powered workflow where specialized AI agents
                collaborate to analyze requests, validate outputs and generate
                personalized responses.

            </p>

            <div className="workflow">

                <div className="node start">
                    <h3>👤 User Prompt</h3>
                    <span>Study Plan / Career Goal</span>
                </div>

                <div className="connector"></div>

                <div className="node router">
                    <h3>🧠 Intent Router</h3>
                    <span>Routes Request</span>
                </div>

                <div className="branch-header">

                    <span>Planning Flow</span>

                    <span>Career Flow</span>

                </div>

                <div className="branches">

                    <div className="branch">

                        <div className="node">
                            <h3>📅 Exam Awareness</h3>
                        </div>

                        <div className="connector"></div>

                        <div className="node">
                            <h3>⚡ Plan Generator</h3>
                        </div>

                        <div className="connector"></div>

                        <div className="node">
                            <h3>✅ Validator</h3>
                        </div>

                        <div className="connector"></div>

                        <div className="node">
                            <h3>😊 Comfort</h3>
                        </div>

                        <div className="connector"></div>

                        <div className="node">
                            <h3>🎯 Commitment</h3>
                        </div>

                    </div>

                    <div className="branch">

                        <div className="node suggest">

                            <h3>🚧 Blocker Agent</h3>

                            <span>Find Skill Gaps</span>

                        </div>

                        <div className="connector"></div>

                        <div className="node suggest">

                            <h3>🗺️ Roadmap Agent</h3>

                            <span>Generate Learning Path</span>

                        </div>

                    </div>

                </div>

                <div className="connector"></div>

                <div className="node end">

                    <h3>✨ Personalized Response</h3>

                    <span>Returned to Frontend</span>

                </div>

            </div>

        </section>

    );

}

export default Features;