const QuestionBlock = ({ question, selectedAnswer, onSelect, questionNumber, total }) => {
    return (
        <div>
            <p className="text-gray-500 text-sm mb-2">
                Question {questionNumber} of {total}
            </p>
            <h3 className="text-xl font-semibold mb-4">{question.questionText}</h3>

            <div className="flex flex-col gap-2">
                {question.options.map((option, index) => (
                    <label
                        key={index}
                        className={`flex items-center gap-3 border rounded-md px-4 py-2.5 cursor-pointer ${selectedAnswer === option
                                ? 'border-primary bg-blue-50'
                                : 'border-gray-300'
                            }`}
                    >
                        <input
                            type="radio"
                            name={`question-${questionNumber}`}
                            value={option}
                            checked={selectedAnswer === option}
                            onChange={() => onSelect(option)}
                        />
                        {option}
                    </label>
                ))}
            </div>
        </div>
    );
};

export default QuestionBlock;