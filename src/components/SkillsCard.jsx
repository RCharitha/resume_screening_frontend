function SkillsCard({ skills }) {

    return (

        <div className="skills-card">

            <h3>Skills Detected</h3>

            <div className="skill-list">

                {

                    skills.map((skill, index) => (

                        <span

                            key={index}

                            className="skill"

                        >

                            {skill}

                        </span>

                    ))

                }

            </div>

        </div>

    );

}

export default SkillsCard;