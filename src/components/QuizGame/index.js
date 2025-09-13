import { useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../context/userContext';
import Header from '../Header';
import './index.css';

const QuizGame = () => {
    const data = useContext(UserContext);
    const navigate = useNavigate();

    const [activeQuestionNum, setActiveQuestionNum] = useState(0); // active question number tracking
    const questionsList = data.quiz[activeQuestionNum]; // Question Bank >>
    const optionsList = questionsList.options; // options of the respective question
    const question = questionsList.question; // Question Traking (Question)
    const correctAns = questionsList.answer; // Correct Option (Answer)

    const [isTimerRunning, setIsTimerRunning] = useState(true);
    const [timer, setTimer] = useState(15); // time (15 seconds)
    const [isNextBtnDisable, setIsNextBtnDisable] = useState(true); // Next Button Able/Disable 
     const [isInputElmDisable, setIsInputElmDisable] = useState(false); // Ration Input Able/Disable 
     const [selectedOption, setSelectOption] = useState('');  // Selected Option tracking
    const [score, setScore] = useState(0); // Score You Getting

    /** ON NEXT BUTTON - useCallback so it doesn't change every render */
    const onClikNextButton = useCallback(() => {
        setActiveQuestionNum(prev => prev + 1);
        setIsNextBtnDisable(true);
        setIsInputElmDisable(false);
        setIsTimerRunning(true);
        setTimer(15);
     }, []);

    /* ON SUBMIT BUTTON - useCallback so it doesn't change every render */
    const onClikSubmitButton = useCallback(() => {
        const fromScoreData = {
        yourScore: score,
        questionsCount: data.quiz.length
        };
        navigate('/quiz-review', { state: { fromScoreData } });
    }, [score, data.quiz.length, navigate]);

  /** TIMER useEffect */
    useEffect(() => {
        if (isTimerRunning && timer > 0) {
        const timerId = setInterval(() => {
            setTimer(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timerId);
        }
    }, [isTimerRunning, timer]);

  /** TIMER FINISH useEffect */
    useEffect(() => {
        if (isTimerRunning && timer === 0) {
        if (activeQuestionNum + 1 < data.quiz.length) {
         setIsNextBtnDisable(false);
            onClikNextButton();
         } else {
            onClikSubmitButton();
        }
     }
    },  [
        isTimerRunning,
        timer,
        activeQuestionNum,
        data.quiz.length,
        onClikNextButton,
        onClikSubmitButton
    ]);

  /** OPTION SELECTING */
    const onClickRadioOption = event => {
        setIsNextBtnDisable(false);
        setIsInputElmDisable(true);
        setSelectOption(event.target.value);
        setIsTimerRunning(false);

        if (correctAns === event.target.value) {
        setScore(prev => prev + 1);
        }
    };

        const buttonStatusClass = isNextBtnDisable
        ? 'quiz-game-next-disable-button'
        : 'quiz-game-next-button';

    const isLastQuestion =
        activeQuestionNum < data.quiz.length - 1 ? (
        <button
         type="button"
         disabled={isNextBtnDisable}
         className={buttonStatusClass}
         onClick={onClikNextButton}
        >
            Next
        </button>
        ) : (
        <button
            type="submit"
            className={buttonStatusClass}
            disabled={isNextBtnDisable}
            onClick={onClikSubmitButton}
        >
        Submit
        </button>
     );

    // Activated Question Number
    const questionNumber = activeQuestionNum + 1;

    return (
        <>
        <Header />
        <div className="bg-quiz-game-container">
            {/*  <<< Quiz Game Card >>>  */}
            <div className="quiz-game-card-container">
            {/*  Score and Timer Content  */}
            <div className="quiz-score-timer-container">
                <div className="quiz-score-board-container">
            
                {/*  Score  */}
                <p className="quiz-score">
                    <span className="quiz-score-span">{questionNumber}</span>/10
                </p>
                <p className="quiz-score-text">Question</p>
                </div>
                <div className="quiz-timer-board-container">

                {/*  Time  */}
                <p className="quiz-timer">{timer}</p>
                 <p className="quiz-timer-text">Timer</p>
                </div>
            </div>

            {/* Question */}
            <div className="quiz-game-QA-container">
                <h1 className="quiz-game-question">{question}</h1>
                <ol className="quiz-game-order-list-container">
                {optionsList.map(eachOption => {
                    let ansImg = '';
                    // if condition Selected option and correct option match the correct Icon (png) was shown 
                    // else Selected option and correct option does't match the worng Icon (png) was shown
                    if (
                    selectedOption === correctAns &&
                    eachOption === selectedOption
                    ) {
                    // Correct Image 
                    ansImg = (
                        <img
                        src="https://res.cloudinary.com/dnh9hnjbx/image/upload/v1750575286/Adobe_-_file_1_right_icon.png"
                        alt="right icon"
                        className="right-icon-img"
                        />
                    );
                    // Wrong Image 
                    } else if (
                    selectedOption !== correctAns &&
                    eachOption === selectedOption
                    ) {
                    ansImg = (
                        <img
                        src="https://res.cloudinary.com/dnh9hnjbx/image/upload/v1750575335/Adobe_-_file_2_wrong_icon.png"
                        alt="wrong icon" 
                        className="wrong-icon-img"
                        />
                    );
                    }

                    return (
                    <li
                        key={eachOption}
                        className="options-list-items-container"
                    >
                        <div className="options-div-container">
                        {/* Options Radio Input */}
                         <input
                            id={eachOption}
                            type="radio"
                            value={eachOption}
                            name="options"
                            onClick={onClickRadioOption}
                            disabled={isInputElmDisable}
                            className="options-radio-input"
                        />
                        <label
                            htmlFor={eachOption}
                            className="options-label-text"
                         >
                            {eachOption}
                        </label>
                        {/* Image should display depending on your Answer */}
                        {ansImg} 
                        </div>
                    </li>
                    );
                })}
                </ol>
            </div>

            {/* Next/Submit Button */}
            {isLastQuestion}
         </div>
        </div>
        </>
    );
};

    export default QuizGame;
