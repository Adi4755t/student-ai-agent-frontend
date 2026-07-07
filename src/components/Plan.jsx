import Day from "./Day";

function Plan({ schedule }) {

    if (!schedule || schedule.length === 0) return null;

    return (

        <section className="plan-section">

            <h2 className="plan-title">

                📅 Daily Study Schedule

            </h2>

            <div className="plan-grid">

                {

                    schedule.map((day) => (

                        <Day

                            key={day.day}

                            day={day}

                        />

                    ))

                }

            </div>

        </section>

    );

}

export default Plan;