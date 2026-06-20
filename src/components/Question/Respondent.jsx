import Status from "./Status";

const format = (text) =>
    text
        .replaceAll("_", " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());

export default function Respondent({
    respondent,
    options,
}) {
    return (
        <div className="question__respondent">
            <h4 className="question__respondent-title">
                {format(respondent.respondent)}
            </h4>

            <div className="question__statuses">
                <div className="question__statuses-title">
                    Applicable Statuses
                </div>

                {respondent.statuses.map((status) => (
                    <Status
                        key={status.status}
                        status={status}
                        options={options}
                    />
                ))}
            </div>
        </div>
    );
}