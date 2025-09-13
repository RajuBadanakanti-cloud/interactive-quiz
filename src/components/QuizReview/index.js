import { useLocation, useNavigate } from 'react-router-dom'
import Header from '../Header'
import './index.css'


const QuizReview = () => {
// we can access the data via location state So I'm access the data(score..) from QuizGame Component
const location = useLocation()
const navigate = useNavigate()
const {state} = location 
const {fromScoreData} = state 
const {yourScore,questionsCount} = fromScoreData
const getScore = (yourScore/questionsCount)*100 // score

const isReviewSatus = yourScore > (questionsCount/2) // score qualified condition review


// After clicking on Button we - Back To Home (replace)
const onBackToHomeButton = () => {
navigate("/",{replace:true})
}

// TEST SUCCESS REVIEW
const quizSucessReview = () => {
    return (
            <div className='quiz-pass-view-container'>
            {/* Qualified Image */}
            <img src="https://res.cloudinary.com/dnh9hnjbx/image/upload/v1755859573/Projects%20Resources/Quiz_qualified_png.png"
                alt="winner trophy"className='quiz-winner-trophy-img'/>
            <p className='quiz-review-success-para'>Congratulations!</p> 
            <h1 className='quiz-review-score-text'>{getScore}% Correctly Answered</h1> 
            <p className='quiz-review-score-status-text'>Quiz Game Completed Successfully</p>
            <button type='button' className='back-to-home-button' onClick={onBackToHomeButton}>Back to Home</button> 
            </div>
    )
}


// TEST FAILURE REVIEW
const quizFailureReview = () => {
return (
         <div className='quiz-failure-view-container'>
            {/* Failure Image */}
            <img src="https://res.cloudinary.com/dnh9hnjbx/image/upload/v1755859492/Projects%20Resources/Quiz_not_qualified_png.png"
                alt="Failed Test"className='quiz-failure-img'/>
            <p className='quiz-review-failure-para'>Failed!</p> 
            <h1 className='quiz-review-score-text'>{getScore}% Correctly Answered</h1> 
            <p className='quiz-review-score-status-text'>Quiz Game Completed, Test Failed</p>
            <button type='button' className='back-to-home-button' onClick={onBackToHomeButton}>Back to Home</button> 
            </div>
)
}


    return (
        <>
        <Header/>
        <div className='bg-quiz-review-container'>
        {/* This card is render depending on your quiz results */}
        <div className='quiz-review-card-container'>
             {isReviewSatus ? quizSucessReview(): quizFailureReview()}
        </div> 
        </div>
        </>
    )

}

export default QuizReview