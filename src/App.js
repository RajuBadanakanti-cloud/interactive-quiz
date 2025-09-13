import React from 'react'
import {BrowserRouter,Routes, Route} from 'react-router-dom'

import Home from './components/Home/'
import QuizGame from './components/QuizGame/'
import QuizReview from './components/QuizReview/'

import './App.css';


const App = () => {
  return (
<BrowserRouter>
<Routes>
      <Route exact path='/' element={<Home />} /> 
      <Route exact path='/quiz-game' element={<QuizGame/>}/>
      <Route exact path='/quiz-review' element={<QuizReview/>}/>

</Routes>
  </BrowserRouter>
)
}

export default App;
