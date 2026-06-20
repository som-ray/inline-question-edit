import { useState } from "react";
import { FiEdit2, FiTrash2, FiPlus, FiCheck, FiX } from "react-icons/fi";

export default function AnswerOptions({
    options,
    addOption,
    updateOption,
    deleteOption,
}) {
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
            <h3 className="question__section-title">
                Answer Options
            </h3>

            <div className="question__options">
                {options.map((option, index) => (
                    <div
                        key={index}
                        className="question__option-row"
                    >
                        <input
                            value={option}
                            readOnly={editingIndex !== index}
                            onChange={(e) =>
                                updateOption(index, e.target.value)
                            }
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