function BlockerCard({ blocker, onClick }) {

    function priorityColor(priority) {

        switch (priority) {

            case "HIGH":
                return "high";

            case "MEDIUM":
                return "medium";

            default:
                return "low";

        }

    }

    return (

        <div

            className="blocker-card"

            onClick={onClick}

        >

            <div className="blocker-top">

                <h3>

                    {blocker.title}

                </h3>

                <span

                    className={`priority ${priorityColor(blocker.priority)}`}

                >

                    {blocker.priority}

                </span>

            </div>

            <p>

                {blocker.reason}

            </p>

            <div className="blocker-bottom">

                <span>

                    Click to generate roadmap

                </span>

                <span className="arrow">

                    →

                </span>

            </div>

        </div>

    );

}

export default BlockerCard;