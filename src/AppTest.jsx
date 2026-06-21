import { useState } from "react";


const data = {
  id: 124,
  priority: 1,
  question: "How strong is the relationship with the client?",
  option: {
    options: [
      "Very Positive",
      "Positive",
      "Average",
      "New client",
    ],
  },
  scoring_rules: {
    rules: [
      {
        respondent: "first_respondent",
        statuses: [
          {
            status: "Awaiting Update From Senior",
            applied_fields: [
              {
                fieldIndex: 1,
                fieldValue: "pcr_response",
                value: [16, 8, 4, 0],
              },
            ],
          },
          {
            status: "Not from this field",
            applied_fields: [
              {
                fieldIndex: 1,
                fieldValue: "pcr_response",
                value: [12, 6, 2, 0],
              },
            ],
          },
        ],
      },
      {
        respondent: "second_respondent",
        statuses: [
          {
            status: "Awaiting Update From Senior",
            applied_fields: [
              {
                fieldIndex: 1,
                fieldValue: "pcr_response",
                value: [16, 8, 4, 0],
              },
            ],
          },
        ],
      },
    ],
  },
};

const options = [
  "Very Positive",
  "Positive",
  "Average",
  "New client",
];

export default function AppTest() {
  const [optn, setOptn] = useState(options);

  function deleteOption(index) {
    setOptn((prev) => prev.filter((_, i) => i !== index));
  }

  function updateOption(index, value) {
    setOptn((prev) =>
      prev.map((option, i) => (i === index ? value : option))
    );
  }

  return (
    <div className="app">
      <Options
        options={optn}
        update={updateOption}
        del={deleteOption}
      />
    </div>
  );
}

function Options({ options, update, del }) {
  const [editingIndex, setEditingIndex] = useState(null);
  const [value, setValue] = useState("");

  function handleEdit(index, option) {
    setEditingIndex(index);
    setValue(option);
  }

  function handleSave(index) {
    update(index, value);
    setEditingIndex(null);
    setValue("");
  }

  return (
    <div>
      {options.map((option, index) => (
        <div key={index}>
          {editingIndex === index ? (
            <>
              <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />

              <button onClick={() => handleSave(index)}>
                Save
              </button>
            </>
          ) : (
            <>
              <input value={option} readOnly />

              <button
                onClick={() => handleEdit(index, option)}
              >
                Edit
              </button>
            </>
          )}

          <button onClick={() => del(index)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}