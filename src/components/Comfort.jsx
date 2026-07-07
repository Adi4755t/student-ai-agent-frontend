function Comfort({ score }) {

    let status = "Needs Improvement";

    let color = "#ef4444";

    if (score >= 80) {

        status = "Excellent";

        color = "#22c55e";

    }

    else if (score >= 60) {

        status = "Balanced";

        color = "#3b82f6";

    }

    else if (score >= 40) {

        status = "Moderate";

        color = "#f59e0b";

    }

    return (

        <div className="comfort-card">

            <div className="card-title">

                💙 Comfort Score

            </div>

            <div

                className="comfort-circle"

                style={{

                    borderColor: color

                }}

            >

                <h1>{score}</h1>

                <span>/100</span>

            </div>

            <h3

                style={{

                    color

                }}

            >

                {status}

            </h3>

        </div>

    );

}

export default Comfort;