import Field from "./Field";

export default function Status({
    status,
    options,
}) {
    return (
        <div className="question__status">
            <h5 className="question__status-title">
                {status.status}
            </h5>

            <div className="question__fields">
                <div className="question__fields-title">
                    Affected Fields
                </div>

                {status.applied_fields.map((field) => (
                    <Field
                        key={field.fieldIndex}
                        field={field}
                        options={options}
                    />
                ))}
            </div>
        </div>
    );
}