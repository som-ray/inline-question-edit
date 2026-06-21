import { act, useReducer, useState } from 'react'
import Options from './Options';

function reducer(state, action) {
    console.log(state, action)
    switch (action.type) {
        case "ADD_NEW_OPTION": {
            console.log(action.payload)
            return state;
        };
        case "UPDATE_OPTION": {
            console.log(action)
            return state;
        };
        case "DELETE_OPTION": {
            console.log(action)
            return state;
        };

        default: return state;
    }
}

export default function Question({ question }) {
    const [draftQuestion, dispatch] = useReducer(reducer, question)
    return (
        <div>
            <QuestionHeader
                questionText={draftQuestion.question}
                priority={draftQuestion.priority}
            />

            <Options
                options={draftQuestion.option.options}
                dispatch={dispatch}
            />

            <Respondents
                respondents={draftQuestion.scoring_rules.rules}
            />
        </div>
    );
}





function QuestionHeader({ questionText, priority }) {
    return (
        <div>
            <h3>{questionText}</h3>
            <strong>Priority: {priority}</strong>
        </div>
    );
}


function Respondents({ respondents }) {
    return (
        <div>
            <h4>Respondents</h4>

            {respondents.map((respondent, index) => (
                <Respondent
                    key={index}
                    respondent={respondent}
                />
            ))}
        </div>
    );
}

function Respondent({ respondent }) {
    return (
        <div style={{ marginLeft: "20px", marginBottom: "20px" }}>
            <h5>{respondent.respondent}</h5>

            <Statuses statuses={respondent.statuses} />
        </div>
    );
}

function Statuses({ statuses }) {
    return (
        <div>
            {statuses.map((status, index) => (
                <Status
                    key={index}
                    status={status}
                />
            ))}
        </div>
    );
}

function Status({ status }) {
    return (
        <div
            style={{
                marginLeft: "20px",
                padding: "10px",
                border: "1px solid #ddd",
                marginBottom: "10px",
            }}
        >
            <p>
                <strong>Status:</strong> {status.status}
            </p>

            <h6>Applied Fields</h6>

            {status.applied_fields.map((field, index) => (
                <div
                    key={index}
                    style={{ marginLeft: "20px", marginBottom: "10px" }}
                >
                    <p>
                        <strong>Field Index:</strong> {field.fieldIndex}
                    </p>

                    <p>
                        <strong>Field Value:</strong> {field.fieldValue}
                    </p>

                    <p>
                        <strong>Values:</strong> {field.value.join(", ")}
                    </p>
                </div>
            ))}
        </div>
    );
}