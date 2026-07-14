function SuggestionsCard({ suggestions }) {

    return (

        <div className="suggestions-card">

            <h3>Suggestions</h3>

            <ul>

                {suggestions.map((item, index) => (

                    <li key={index}>

                        {item}

                    </li>

                ))}

            </ul>

        </div>

    );

}

export default SuggestionsCard;