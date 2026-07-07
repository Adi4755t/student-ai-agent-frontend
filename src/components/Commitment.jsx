function Commitment({ risk, reason }) {

    let color = "#22c55e";
    let icon = "🟢";

    if (risk === "MEDIUM") {

        color = "#f59e0b";
        icon = "🟡";

    }

    if (risk === "HIGH") {

        color = "#ef4444";
        icon = "🔴";

    }

    return (

        <div className="commitment-card">

            <div className="card-title">

                ⚠️ Commitment Risk

            </div>

            <div
                className="risk-badge"
                style={{
                    background: color
                }}
            >

                {icon} {risk}

            </div>

            <p>

                {reason}

            </p>

        </div>

    );

}

export default Commitment;