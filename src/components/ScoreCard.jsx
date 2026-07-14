function ScoreCard({ score }) {

    return (

        <div className="score-card">

            <h3>Resume Score</h3>

            <div className="progress">

                <div
                    className="progress-fill"
                    style={{ width: `${score}%` }}
                ></div>

            </div>

            <h2>{score}/100</h2>

        </div>

    );

}

export default ScoreCard;