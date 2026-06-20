import { useState } from "react";

import AnswerOptions from "./AnswerOptions";
import Respondent from "./Respondent";
import Header from "./Header";


export default function Question({ initialQuestion }) {
    const [question, setQuestion] = useState(initialQuestion);

    const addOption = (value) => {
        setQuestion((prev) => ({
            ...prev,
            option: {
                ...prev.option,
                options: [...prev.option.options, value],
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
    // console.log(question)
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

                {question.scoring_rules.rules.map((rule) => (
                    <Respondent
                        key={rule.respondent}
                        respondent={rule}
                        options={question.option.options}
                    />
                ))}
            </div>
        </div>
    );
}