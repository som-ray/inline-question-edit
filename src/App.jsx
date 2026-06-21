import { useEffect, useState } from "react";

import { DATA } from "./data/Constant"
import Question from "./components/Question";


export default function App() {
    const [data, setData] = useState([])

    function fetchData() {
        // later will fetch from API
        setData(DATA)
    }

    useEffect(() => {
        fetchData()
    })

    return (
        <div className="app">
            {data.map((q) =>
                <Question
                    question={q}
                    key={q.id}
                />)}
        </div>
    );
}

