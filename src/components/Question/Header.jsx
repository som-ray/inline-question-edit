export default function Header({ question }) {
    return (
        <div className="question__header">
            <h2 className="question__heading">Question</h2>
            <p className="question__text">{question}</p>
        </div>
    );
}