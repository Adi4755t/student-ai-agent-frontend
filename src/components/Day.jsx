function Day({ day }) {

    return (

        <div className="day-card">

            <div className="day-number">

                Day {day.day}

            </div>

            <h2>

                {day.focus}

            </h2>

            <div className="info-row">

                <span>📖 Study</span>

                <strong>{day.studyHours} hrs</strong>

            </div>

            <div className="info-row">

                <span>📝 Revision</span>

                <strong>{day.revisionHours} hrs</strong>

            </div>

            <div className="topics">

                <h4>

                    Topics

                </h4>

                {

                    day.topics.map((topic, index) => (

                        <span

                            className="topic-chip"

                            key={index}

                        >

                            {topic}

                        </span>

                    ))

                }

            </div>

            <div className="breaks">

                <h4>

                    Breaks

                </h4>

                {

                    day.breaks.map((time,index)=>(

                        <span

                            className="break-chip"

                            key={index}

                        >

                            {time}

                        </span>

                    ))

                }

            </div>

        </div>

    );

}

export default Day;