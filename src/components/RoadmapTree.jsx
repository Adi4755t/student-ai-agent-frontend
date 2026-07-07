function RoadmapTree({ roadmap }) {

    if (!roadmap) return null;

    return (

        <section className="roadmap-section">

            <h2>

                {roadmap.title}

            </h2>

            <div className="roadmap-container">

                {

                    roadmap.levels.map((level, index) => (

                        <div

                            key={index}

                            className="roadmap-level"

                        >

                            <div className="level-header">

                                {level.level}

                            </div>

                            <div className="topics">

                                {

                                    level.topics.map((topic, i) => (

                                        <div

                                            key={i}

                                            className="topic-card"

                                        >

                                            <div className="topic-icon">

                                                {String(i + 1).padStart(2, "0")}

                                            </div>

                                            <div className="topic-content">

                                                <h3>

                                                    {topic}

                                                </h3>

                                                <p>

                                                    Recommended topic to master before moving to the next stage.

                                                </p>

                                            </div>

                                            <div className="topic-arrow">

                                                →

                                            </div>

                                        </div>

                                    ))

                                }

                            </div>

                        </div>

                    ))

                }

            </div>

        </section>

    );

}

export default RoadmapTree;