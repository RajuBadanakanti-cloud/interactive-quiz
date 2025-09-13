import { useNavigate } from 'react-router-dom'
import './index.css'

const Header = () => {
  const toHomeNavigation = useNavigate()
  const onClickWebSiteNavBtn = () => {
    toHomeNavigation("/",{replace:true})
  }

  return (
    <div className="bg-header-container" >
      <button type="button" className='quiz-header-logo-button' onClick={onClickWebSiteNavBtn}>
      <img src="https://res.cloudinary.com/dnh9hnjbx/image/upload/v1750062565/Adobe_Express_-_quiz_logo.png"
      alt="quiz-logo" 
      className='quiz-logo-image'/>
      </button>
     <h1 className='quiz-title'>INTERACTIVE QUIZ</h1>
    </div>
)
}

export default Header