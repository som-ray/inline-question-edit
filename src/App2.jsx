import "./css/App.css";

import { useState } from "react";
import { FiEdit2, FiTrash2, FiPlus, FiCheck, FiX } from "react-icons/fi";

import {
    DATA,
    RESPONDENT_OPTIONS,
    STATUSES,
    ALL_FIELD_OPTIONS,
    PCR_FIELD_OPTIONS,
} from "./components/Constant";
import { formatText } from "./components/utils";

let fieldIdCounter = 1000; // generator for new fieldIndex values

function getFieldOptionsForStatus(statusValue) {
    return statusValue === "All" ? ALL_FIELD_OPTIONS : PCR_FIELD_OPTIONS;
}

function isFieldComplete(field, fieldOptionsSource) {
    return Object.prototype.hasOwnProperty.call(fieldOptionsSource, field.fieldValue);
}

function isStatusComplete(status) {
    if (!STATUSES.includes(status.status)) return false;
    const fieldOptionsSource = getFieldOptionsForStatus(status.status);
    return (
        status.applied_fields.length > 0 &&
        status.applied_fields.every((f) => isFieldComplete(f, fieldOptionsSource))
    );
}

function isRespondentComplete(rule) {
    return (
        Object.prototype.hasOwnProperty.call(RESPONDENT_OPTIONS, rule.respondent) &&
        rule.statuses.length > 0 &&
        rule.statuses.every(isStatusComplete)
    );
}

/* ---------------------------------------------------------------- */
/* OptionMapping - editable value per option                        */
/* ---------------------------------------------------------------- */

// function OptionMapping({ options, values, onValueChange }) {
//     return (
//         <div className="question__mapping">
//             <div className="question__mapping-title">
//                 Option → Value Mapping
//             </div>

//             {options.map((option, index) => (
//                 <div key={index} className="question__mapping-row">
//                     <span className="question__mapping-option">
//                         {option}
//                     </span>

//                     <input
//                         className="question__mapping-input"
//                         value={values[index] ?? ""}
//                         placeholder="Enter value"
//                         onChange={(e) => onValueChange(index, e.target.value)}
//                     />
//                 </div>
//             ))}
//         </div>
//     );
// }
function OptionMapping({ options, values, onValueChange }) {
    const [drafts, setDrafts] = useState({}); // { [optionIndex]: draftText }

    const beginEdit = (index) => {
        setDrafts((d) => ({ ...d, [index]: values[index] ?? "" }));
    };

    const changeDraft = (index, val) => {
        setDrafts((d) => ({ ...d, [index]: val }));
    };

    const saveDraft = (index) => {
        onValueChange(index, drafts[index] ?? "");
        setDrafts((d) => {
            const next = { ...d };
            delete next[index];
            return next;
        });
    };

    const cancelDraft = (index) => {
        setDrafts((d) => {
            const next = { ...d };
            delete next[index];
            return next;
        });
    };

    return (
        <div className="question__mapping">
            <div className="question__mapping-title">
                Option → Value Mapping
            </div>

            {options.map((option, index) => {
                const hasSavedValue = !!values[index];
                const isEditing = drafts.hasOwnProperty(index) || !hasSavedValue;

                return (
                    <div key={index} className="question__mapping-row">
                        <span className="question__mapping-option">{option}</span>

                        {isEditing ? (
                            <>
                                <input
                                    autoFocus
                                    value={drafts.hasOwnProperty(index) ? drafts[index] : ""}
                                    placeholder="Enter value"
                                    onChange={(e) => changeDraft(index, e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") saveDraft(index);
                                    }}
                                />

                                <button onClick={() => saveDraft(index)}>
                                    <FiCheck />
                                </button>

                                {hasSavedValue && (
                                    <button onClick={() => cancelDraft(index)}>
                                        <FiX />
                                    </button>
                                )}
                            </>
                        ) : (
                            <>
                                <span className="question__mapping-value">
                                    {values[index]}
                                </span>

                                <button onClick={() => beginEdit(index)}>
                                    <FiEdit2 />
                                </button>
                            </>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

/* ---------------------------------------------------------------- */
/* Field - add/update/delete a field under a status                 */
/* ---------------------------------------------------------------- */

function Field({
    field,
    fieldIdx,
    fieldOptions, // available {label, value} map, scoped to this status + excludes used siblings
    options,
    onUpdateFieldKey,
    onDeleteField,
    onUpdateFieldValue,
}) {
    const isKnownField = Object.prototype.hasOwnProperty.call(
        fieldOptions,
        field.fieldValue
    );
    const [isEditing, setIsEditing] = useState(!isKnownField);

    return (
        <div className="question__field">
            <div className="question__field-header">
                {isEditing ? (
                    <select
                        autoFocus
                        value={isKnownField ? field.fieldValue : ""}
                        onChange={(e) => {
                            onUpdateFieldKey(fieldIdx, e.target.value);
                            setIsEditing(false);
                        }}
                    >
                        <option value="" disabled>
                            -- Select Field --
                        </option>
                        {Object.values(fieldOptions).map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                ) : (
                    <h6 className="question__field-title">
                        {fieldOptions[field.fieldValue]?.label ||
                            formatText(field.fieldValue)}
                    </h6>
                )}

                <button onClick={() => setIsEditing((v) => !v)}>
                    {isEditing ? <FiX /> : <FiEdit2 />}
                </button>

                <button onClick={() => onDeleteField(fieldIdx)}>
                    <FiTrash2 />
                </button>
            </div>

            <OptionMapping
                options={options}
                values={field.value}
                onValueChange={(optionIndex, newValue) =>
                    onUpdateFieldValue(fieldIdx, optionIndex, newValue)
                }
            />
        </div>
    );
}

/* ---------------------------------------------------------------- */
/* Status - add/update/delete a status under a respondent           */
/* ---------------------------------------------------------------- */

function Status({
    status,
    statusIdx,
    options,
    usedStatuses,
    onUpdateStatus,
    onDeleteStatus,
    onAddField,
    onUpdateFieldKey,
    onDeleteField,
    onUpdateFieldValue,
}) {
    const isKnownStatus = STATUSES.includes(status.status);
    const [isEditing, setIsEditing] = useState(!isKnownStatus);

    // const fieldOptionsSource = getFieldOptionsForStatus(status.status);
    // const usedFieldKeys = status.applied_fields.map((f) => f.fieldValue);
    const fieldOptionsSource = getFieldOptionsForStatus(status.status);
    const usedFieldKeys = status.applied_fields.map((f) => f.fieldValue);
    const remainingFieldCount = Object.keys(fieldOptionsSource).filter(
        (k) => !usedFieldKeys.includes(k)
    ).length;
    const hasIncompleteField = status.applied_fields.some(
        (f) => !isFieldComplete(f, fieldOptionsSource)
    );
    const showAddField = isKnownStatus && remainingFieldCount > 0;
    return (
        <div className="question__status">
            <div className="question__status-header">
                {isEditing ? (
                    <select
                        autoFocus
                        value={isKnownStatus ? status.status : ""}
                        onChange={(e) => {
                            onUpdateStatus(statusIdx, e.target.value);
                            setIsEditing(false);
                        }}
                    >
                        <option value="" disabled>
                            -- Select Status --
                        </option>
                        {STATUSES.filter(
                            (s) => s === status.status || !usedStatuses.includes(s)
                        ).map((s) => (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                    </select>
                ) : (
                    <h5 className="question__status-title">{status.status}</h5>
                )}

                <button onClick={() => setIsEditing((v) => !v)}>
                    {isEditing ? <FiX /> : <FiEdit2 />}
                </button>

                <button onClick={() => onDeleteStatus(statusIdx)}>
                    <FiTrash2 />
                </button>
            </div>

            <div className="question__fields">
                <div className="question__fields-title">Affected Fields</div>

                {status.applied_fields.map((field, fieldIdx) => {
                    const fieldOptionsForThis = Object.fromEntries(
                        Object.entries(fieldOptionsSource).filter(
                            ([key]) =>
                                key === field.fieldValue || !usedFieldKeys.includes(key)
                        )
                    );

                    return (
                        <Field
                            key={fieldIdx}
                            field={field}
                            fieldIdx={fieldIdx}
                            fieldOptions={fieldOptionsForThis}
                            options={options}
                            onUpdateFieldKey={onUpdateFieldKey}
                            onDeleteField={onDeleteField}
                            onUpdateFieldValue={onUpdateFieldValue}
                        />
                    );
                })}

                {/* <button onClick={onAddField}>
                    <FiPlus /> Add Field
                </button> */}
                {showAddField && (
                    <button
                        onClick={onAddField}
                        disabled={hasIncompleteField}
                        title={hasIncompleteField ? "Finish the current field before adding another" : ""}
                    >
                        <FiPlus /> Add Field
                    </button>
                )}
            </div>
        </div>
    );
}

/* ---------------------------------------------------------------- */
/* Respondent - add/update/delete a respondent under a question     */
/* ---------------------------------------------------------------- */

function Respondent({
    respondent,
    ruleIdx,
    options,
    usedRespondents,
    onUpdateRespondent,
    onDeleteRespondent,
    onAddStatus,
    onUpdateStatus,
    onDeleteStatus,
    onAddField,
    onUpdateFieldKey,
    onDeleteField,
    onUpdateFieldValue,
}) {
    const isKnownRespondent = Object.prototype.hasOwnProperty.call(
        RESPONDENT_OPTIONS,
        respondent.respondent
    );


    const [isEditing, setIsEditing] = useState(!isKnownRespondent);

    const usedStatuses = respondent.statuses.map((s) => s.status);
    const allStatusOptionsUsed = usedStatuses.length >= STATUSES.length;
    const hasIncompleteStatus = respondent.statuses.some((s) => !isStatusComplete(s));
    return (
        <div className="question__respondent">
            <div className="question__respondent-header">
                {isEditing ? (
                    <select
                        autoFocus
                        value={isKnownRespondent ? respondent.respondent : ""}
                        onChange={(e) => {
                            onUpdateRespondent(ruleIdx, e.target.value);
                            setIsEditing(false);
                        }}
                    >
                        <option value="" disabled>
                            -- Select Respondent --
                        </option>
                        {Object.values(RESPONDENT_OPTIONS)
                            .filter(
                                (opt) =>
                                    opt.value === respondent.respondent ||
                                    !usedRespondents.includes(opt.value)
                            )
                            .map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                    </select>
                ) : (
                    <h4 className="question__respondent-title">
                        {RESPONDENT_OPTIONS[respondent.respondent]?.label ||
                            formatText(respondent.respondent)}
                    </h4>
                )}

                <button onClick={() => setIsEditing((v) => !v)}>
                    {isEditing ? <FiX /> : <FiEdit2 />}
                </button>

                <button onClick={() => onDeleteRespondent(ruleIdx)}>
                    <FiTrash2 />
                </button>
            </div>

            <div className="question__statuses">
                <div className="question__statuses-title">
                    Applicable Statuses
                </div>

                {respondent.statuses.map((status, statusIdx) => (
                    <Status
                        key={statusIdx}
                        status={status}
                        statusIdx={statusIdx}
                        options={options}
                        usedStatuses={usedStatuses}
                        onUpdateStatus={onUpdateStatus}
                        onDeleteStatus={onDeleteStatus}
                        onAddField={() => onAddField(statusIdx)}
                        onUpdateFieldKey={(fieldIdx, val) =>
                            onUpdateFieldKey(statusIdx, fieldIdx, val)
                        }
                        onDeleteField={(fieldIdx) => onDeleteField(statusIdx, fieldIdx)}
                        onUpdateFieldValue={(fieldIdx, optIdx, val) =>
                            onUpdateFieldValue(statusIdx, fieldIdx, optIdx, val)
                        }
                    />
                ))}

                {!allStatusOptionsUsed && (
                    <button
                        onClick={onAddStatus}
                        disabled={hasIncompleteStatus}
                        title={hasIncompleteStatus ? "Finish the current status before adding another" : ""}
                    >
                        <FiPlus /> Add Status
                    </button>
                )}
            </div>
        </div>
    );
}

/* ---------------------------------------------------------------- */
/* Question - owns all state                                        */
/* ---------------------------------------------------------------- */

function Question({ initialQuestion }) {
    const [question, setQuestion] = useState(initialQuestion);

    /* ---------- Options ---------- */

    const addOption = (value) => {
        setQuestion((prev) => ({
            ...prev,
            option: {
                ...prev.option,
                options: [...prev.option.options, value],
            },
            // keep every field's value[] array in sync with the new option slot
            scoring_rules: {
                ...prev.scoring_rules,
                rules: prev.scoring_rules.rules.map((rule) => ({
                    ...rule,
                    statuses: rule.statuses.map((status) => ({
                        ...status,
                        applied_fields: status.applied_fields.map((field) => ({
                            ...field,
                            value: [...field.value, ""],
                        })),
                    })),
                })),
            },
        }));
    };

    const updateOption = (index, value) => {
        setQuestion((prev) => ({
            ...prev,
            option: {
                ...prev.option,
                options: prev.option.options.map((option, i) =>
                    i === index ? value : option
                ),
            },
        }));
    };

    const deleteOption = (index) => {
        if (!window.confirm("Delete this option?")) return;

        setQuestion((prev) => ({
            ...prev,
            option: {
                ...prev.option,
                options: prev.option.options.filter((_, i) => i !== index),
            },
            scoring_rules: {
                ...prev.scoring_rules,
                rules: prev.scoring_rules.rules.map((rule) => ({
                    ...rule,
                    statuses: rule.statuses.map((status) => ({
                        ...status,
                        applied_fields: status.applied_fields.map((field) => ({
                            ...field,
                            value: field.value.filter((_, i) => i !== index),
                        })),
                    })),
                })),
            },
        }));
    };

    /* ---------- Respondent (rule) ---------- */

    const addRespondent = () => {
        setQuestion((prev) => ({
            ...prev,
            scoring_rules: {
                ...prev.scoring_rules,
                rules: [
                    ...prev.scoring_rules.rules,
                    {
                        respondent: "",
                        statuses: [
                            {
                                status: "",
                                applied_fields: [
                                    {
                                        fieldIndex: fieldIdCounter++,
                                        fieldValue: "",
                                        value: Array(prev.option.options.length).fill(""),
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
        }));
    };

    const updateRespondent = (ruleIdx, newValue) => {
        setQuestion((prev) => ({
            ...prev,
            scoring_rules: {
                ...prev.scoring_rules,
                rules: prev.scoring_rules.rules.map((rule, i) =>
                    i === ruleIdx ? { ...rule, respondent: newValue } : rule
                ),
            },
        }));
    };

    const deleteRespondent = (ruleIdx) => {
        if (!window.confirm("Delete this respondent and everything under it?"))
            return;

        setQuestion((prev) => ({
            ...prev,
            scoring_rules: {
                ...prev.scoring_rules,
                rules: prev.scoring_rules.rules.filter((_, i) => i !== ruleIdx),
            },
        }));
    };

    /* ---------- Status ---------- */

    const addStatus = (ruleIdx) => {
        setQuestion((prev) => ({
            ...prev,
            scoring_rules: {
                ...prev.scoring_rules,
                rules: prev.scoring_rules.rules.map((rule, i) =>
                    i !== ruleIdx
                        ? rule
                        : {
                            ...rule,
                            statuses: [
                                ...rule.statuses,
                                {
                                    status: "",
                                    applied_fields: [
                                        {
                                            fieldIndex: fieldIdCounter++,
                                            fieldValue: "",
                                            value: Array(prev.option.options.length).fill(""),
                                        },
                                    ],
                                },
                            ],
                        }
                ),
            },
        }));
    };

    const updateStatus = (ruleIdx, statusIdx, newValue) => {
        setQuestion((prev) => ({
            ...prev,
            scoring_rules: {
                ...prev.scoring_rules,
                rules: prev.scoring_rules.rules.map((rule, i) =>
                    i !== ruleIdx
                        ? rule
                        : {
                            ...rule,
                            statuses: rule.statuses.map((status, j) =>
                                j === statusIdx
                                    ? { ...status, status: newValue }
                                    : status
                            ),
                        }
                ),
            },
        }));
    };

    const deleteStatus = (ruleIdx, statusIdx) => {
        if (!window.confirm("Delete this status and its fields?")) return;

        setQuestion((prev) => ({
            ...prev,
            scoring_rules: {
                ...prev.scoring_rules,
                rules: prev.scoring_rules.rules.map((rule, i) =>
                    i !== ruleIdx
                        ? rule
                        : {
                            ...rule,
                            statuses: rule.statuses.filter((_, j) => j !== statusIdx),
                        }
                ),
            },
        }));
    };

    /* ---------- Field ---------- */

    const addField = (ruleIdx, statusIdx) => {
        setQuestion((prev) => ({
            ...prev,
            scoring_rules: {
                ...prev.scoring_rules,
                rules: prev.scoring_rules.rules.map((rule, i) =>
                    i !== ruleIdx
                        ? rule
                        : {
                            ...rule,
                            statuses: rule.statuses.map((status, j) =>
                                j !== statusIdx
                                    ? status
                                    : {
                                        ...status,
                                        applied_fields: [
                                            ...status.applied_fields,
                                            {
                                                fieldIndex: fieldIdCounter++,
                                                fieldValue: "",
                                                value: Array(
                                                    prev.option.options.length
                                                ).fill(""),
                                            },
                                        ],
                                    }
                            ),
                        }
                ),
            },
        }));
    };

    const updateFieldKey = (ruleIdx, statusIdx, fieldIdx, newValue) => {
        setQuestion((prev) => ({
            ...prev,
            scoring_rules: {
                ...prev.scoring_rules,
                rules: prev.scoring_rules.rules.map((rule, i) =>
                    i !== ruleIdx
                        ? rule
                        : {
                            ...rule,
                            statuses: rule.statuses.map((status, j) =>
                                j !== statusIdx
                                    ? status
                                    : {
                                        ...status,
                                        applied_fields: status.applied_fields.map(
                                            (field, k) =>
                                                k === fieldIdx
                                                    ? { ...field, fieldValue: newValue }
                                                    : field
                                        ),
                                    }
                            ),
                        }
                ),
            },
        }));
    };

    const deleteField = (ruleIdx, statusIdx, fieldIdx) => {
        if (!window.confirm("Delete this field?")) return;

        setQuestion((prev) => ({
            ...prev,
            scoring_rules: {
                ...prev.scoring_rules,
                rules: prev.scoring_rules.rules.map((rule, i) =>
                    i !== ruleIdx
                        ? rule
                        : {
                            ...rule,
                            statuses: rule.statuses.map((status, j) =>
                                j !== statusIdx
                                    ? status
                                    : {
                                        ...status,
                                        applied_fields: status.applied_fields.filter(
                                            (_, k) => k !== fieldIdx
                                        ),
                                    }
                            ),
                        }
                ),
            },
        }));
    };

    const updateFieldValue = (ruleIdx, statusIdx, fieldIdx, optionIdx, newValue) => {
        setQuestion((prev) => ({
            ...prev,
            scoring_rules: {
                ...prev.scoring_rules,
                rules: prev.scoring_rules.rules.map((rule, i) =>
                    i !== ruleIdx
                        ? rule
                        : {
                            ...rule,
                            statuses: rule.statuses.map((status, j) =>
                                j !== statusIdx
                                    ? status
                                    : {
                                        ...status,
                                        applied_fields: status.applied_fields.map(
                                            (field, k) =>
                                                k !== fieldIdx
                                                    ? field
                                                    : {
                                                        ...field,
                                                        value: field.value.map(
                                                            (v, idx) =>
                                                                idx === optionIdx
                                                                    ? newValue
                                                                    : v
                                                        ),
                                                    }
                                        ),
                                    }
                            ),
                        }
                ),
            },
        }));
    };

    const usedRespondents = question.scoring_rules.rules.map((r) => r.respondent);

    const allRespondentOptionsUsed =
        usedRespondents.length >= Object.keys(RESPONDENT_OPTIONS).length;

    const hasIncompleteRespondent = question.scoring_rules.rules.some(
        (r) => !isRespondentComplete(r)
    );


    return (
        <div className="question">
            <Header question={question.question} />

            <AnswerOptions
                options={question.option.options}
                addOption={addOption}
                updateOption={updateOption}
                deleteOption={deleteOption}
            />

            <div className="question__section">
                <h3 className="question__section-title">
                    Applicable Respondents
                </h3>

                {question.scoring_rules.rules.map((rule, ruleIdx) => (
                    <Respondent
                        key={ruleIdx}
                        respondent={rule}
                        ruleIdx={ruleIdx}
                        options={question.option.options}
                        usedRespondents={usedRespondents}
                        onUpdateRespondent={updateRespondent}
                        onDeleteRespondent={deleteRespondent}
                        onAddStatus={() => addStatus(ruleIdx)}
                        onUpdateStatus={(statusIdx, val) =>
                            updateStatus(ruleIdx, statusIdx, val)
                        }
                        onDeleteStatus={(statusIdx) => deleteStatus(ruleIdx, statusIdx)}
                        onAddField={(statusIdx) => addField(ruleIdx, statusIdx)}
                        onUpdateFieldKey={(statusIdx, fieldIdx, val) =>
                            updateFieldKey(ruleIdx, statusIdx, fieldIdx, val)
                        }
                        onDeleteField={(statusIdx, fieldIdx) =>
                            deleteField(ruleIdx, statusIdx, fieldIdx)
                        }
                        onUpdateFieldValue={(statusIdx, fieldIdx, optIdx, val) =>
                            updateFieldValue(ruleIdx, statusIdx, fieldIdx, optIdx, val)
                        }
                    />
                ))}

                {/* <button onClick={addRespondent}>
                    <FiPlus /> Add Respondent
                </button> */}
                {!allRespondentOptionsUsed && (
                    <button
                        onClick={addRespondent}
                        disabled={hasIncompleteRespondent}
                        title={hasIncompleteRespondent ? "Finish the current respondent before adding another" : ""}
                    >
                        <FiPlus /> Add Respondent
                    </button>
                )}
            </div>
        </div>
    );
}

function Header({ question }) {
    return (
        <div className="question__header">
            <h2 className="question__heading">Question</h2>
            <p className="question__text">{question}</p>
        </div>
    );
}

/* ---------------------------------------------------------------- */
/* AnswerOptions - unchanged                                         */
/* ---------------------------------------------------------------- */

function AnswerOptions({ options, addOption, updateOption, deleteOption }) {
    const [editingIndex, setEditingIndex] = useState(null);
    const [isAdding, setIsAdding] = useState(false);
    const [newOption, setNewOption] = useState("");

    const handleAdd = () => {
        if (!newOption.trim()) return;
        addOption(newOption.trim());
        setNewOption("");
        setIsAdding(false);
    };

    return (
        <div className="question__section">
            <h3 className="question__section-title">Answer Options</h3>

            <div className="question__options">
                {options.map((option, index) => (
                    <div key={index} className="question__option-row">
                        <input
                            value={option}
                            readOnly={editingIndex !== index}
                            onChange={(e) => updateOption(index, e.target.value)}
                        />

                        {editingIndex === index ? (
                            <button onClick={() => setEditingIndex(null)}>
                                <FiCheck />
                            </button>
                        ) : (
                            <button onClick={() => setEditingIndex(index)}>
                                <FiEdit2 />
                            </button>
                        )}

                        <button onClick={() => deleteOption(index)}>
                            <FiTrash2 />
                        </button>
                    </div>
                ))}

                {isAdding && (
                    <div className="question__option-row">
                        <input
                            autoFocus
                            value={newOption}
                            onChange={(e) => setNewOption(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") handleAdd();
                            }}
                        />

                        <button onClick={handleAdd}>
                            <FiCheck />
                        </button>

                        <button
                            onClick={() => {
                                setIsAdding(false);
                                setNewOption("");
                            }}
                        >
                            <FiX />
                        </button>
                    </div>
                )}
            </div>

            {!isAdding && (
                <button onClick={() => setIsAdding(true)}>
                    <FiPlus /> Add Option
                </button>
            )}
        </div>
    );
}

export default function App() {
    return (
        <div className="app">
            {DATA.map((q) => (
                <Question initialQuestion={q} key={q.question} />
            ))}
        </div>
    );
}