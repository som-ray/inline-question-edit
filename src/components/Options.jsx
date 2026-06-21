import { useState } from "react"

export default function Options({ options, dispatch }) {
    const [isAdding, setIsAdding] = useState(false)
    const [newOption, setNewOption] = useState("")

    function handelAddBtn() {
        if (isAdding) {
            dispatch({ payload: newOption, type: "ADD_NEW_OPTION" })
            setNewOption("")
        }

        setIsAdding(!isAdding);
    }
    return (<div className='options__container'>
        {options.map((op, idx) => <Option
            value={op}
            index={idx}
            key={idx + op}
            dispatch={dispatch}
        />)}

        {isAdding && <input placeholder='add option' onInput={(e) => setNewOption(e.target.value)} />}
        <button onClick={handelAddBtn}>{isAdding ? "Save" : "Add"}</button>
    </div>)
}

function Option({ index, value, dispatch }) {
    const [isUpdating, setIsUpdating] = useState(false);
    const [updatedOption, setUpdatedOption] = useState(value);

    function handleOptionUpdate() {
        if (isUpdating) {
            dispatch({
                type: "UPDATE_OPTION",
                payload: {
                    index,
                    value: updatedOption,
                },
            });
        } else {
            setUpdatedOption(value);
        }

        setIsUpdating(prev => !prev);
    }

    return (
        <div className="options__option">
            <input
                type="text"
                value={isUpdating ? updatedOption : value}
                readOnly={!isUpdating}
                onChange={(e) => setUpdatedOption(e.target.value)}
            />

            <button onClick={handleOptionUpdate}>
                {isUpdating ? "Save" : "✒️"}
            </button>

            <button onClick={() => dispatch({ type: "DELETE_OPTION", payload: index })}>
                🗑️
            </button>
        </div>
    );
}