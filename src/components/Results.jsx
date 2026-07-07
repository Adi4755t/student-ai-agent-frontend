import Summary from "./Summary";
import Comfort from "./Comfort";
import Commitment from "./Commitment";
import Plan from "./Plan";

function Results({ result }) {

    if (!result) return null;

    return (

        <section className="results">

            <Summary studyPlan={result.studyPlan} />

            <div className="top-cards">

                <Comfort score={result.comfortScore} />

                <Commitment

                    risk={result.commitmentRisk}

                    reason={result.commitmentReason}

                />

            </div>

            <Plan

                schedule={result.studyPlan.schedule}

            />

        </section>

    );

}

export default Results;