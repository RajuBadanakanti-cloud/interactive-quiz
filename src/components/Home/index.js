import {useNavigate} from 'react-router-dom'

import './index.css'

const Home = () => {

const navigate = useNavigate()

// Navigation to Home Button
const onClickStartBtn = () =>{
    navigate("/quiz-game", {replace:true})
}

    return (
        <div className='bg-home-container'>
        {/* Home Card */}
        <div className='home-card-container'>
            <img src="https://res.cloudinary.com/dnh9hnjbx/image/upload/v1755858158/Projects%20Resources/Quiz_home_png_illution.png" 
            className="home-website-logo"
            alt="home-website-logo"/> 
            <p className="home-quiz-headig">Evaluate Your <span className='home-headig-span'>Web Development </span>Expertise</p>

            {/* Navigation to Home Button */}
            <button type="button" className='home-quiz-start-button'onClick={onClickStartBtn}>Start</button>

            {/* wanring note */}
            <div className='home-warnings-container'>
                <img src="https://res.cloudinary.com/dnh9hnjbx/image/upload/v1750137702/m49xfo2mfltfyrzqds6c.png"
                className='warning-image'
                alt="warning icon"/>
                <p className='warning-note'>All the progress will be lost, if you reload during the quiz</p>
            </div>
        </div>
        </div>


    )
}

export default Home