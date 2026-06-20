import "./css/App.css";

import { DATA } from "./components/Constant";
import Question from "./components/Question/Question";

export default function App() {
  return (
    <div className="app">
      <Question initialQuestion={DATA[2]} />
    </div>
  );
}