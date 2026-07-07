function Summary({ studyPlan }) {

    return (

        <div className="summary-card">

            <h2>📚 Study Plan Summary</h2>

            <div className="summary-grid">

                <div className="summary-box">

                    <span>Title</span>

                    <h3>{studyPlan.title}</h3>

                </div>

                <div className="summary-box">

                    <span>Total Days</span>

                    <h3>{studyPlan.totalDays}</h3>

                </div>

                <div className="summary-box">

                    <span>Daily Hours</span>

                    <h3>{studyPlan.dailyHours} hrs</h3>

                </div>

                <div className="summary-box">

                    <span>Break Duration</span>

                    <h3>{studyPlan.breakDuration}</h3>

                </div>

                <div className="summary-box">

                    <span>Revision Days</span>

                    <h3>{studyPlan.revisionDays}</h3>

                </div>

            </div>

        </div>

    );

}

export default Summary;