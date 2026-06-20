// import OptionMapping from "./OptionMapping";
import { formatText } from "../utils";

export default function Field({
    field,
    options,
}) {

    console.log(options)
    console.log(field)
    return (
        <div className="question__field">
            <h6 className="question__field-title">
                {formatText(field.fieldValue)}
            </h6>

            <OptionMapping
                options={options}
                values={field.value}
            />
        </div>
    );
}

function OptionMapping({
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