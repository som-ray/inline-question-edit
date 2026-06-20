export default function OptionMapping({
    options,
    values,
}) {
    return (
        <div className="question__mapping">
            <div className="question__mapping-title">
                Option → Value Mapping
            </div>

            {options.map((option, index) => (
                <div
                    key={option}
                    className="question__mapping-row"
                >
                    <span className="question__mapping-option">
                        {option}
                    </span>

                    <span className="question__mapping-value">
                        {values[index]}
                    </span>
                </div>
            ))}
        </div>
    );
}