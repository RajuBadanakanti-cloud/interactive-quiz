import React from "react"; 
// Defult Data 
  const quizData = {
  "quiz": [
    {
      "id": 1,
      "question": "What does HTML stand for?",
      "options": [
        "Hyper Text Markup Language",
        "Home Tool Markup Language",
        "Hyperlinks and Text Markup Language",
        "High Text Markup Language"
      ],
      "answer": "Hyper Text Markup Language",
      "category": "HTML",
      "difficulty": "Easy"
    },
    {
      "id": 2,
      "question": "Which tag is used to insert an image in HTML?",
      "options": ["<image>", "<img>", "<src>", "<pic>"],
      "answer": "<img>",
      "category": "HTML",
      "difficulty": "Easy"
    },
    {
  
      "id": 3,
      "question": "Which unit is NOT relative in CSS?",
      "options": ["em", "rem", "%", "px"],
      "answer": "px",
      "category": "CSS",
      "difficulty": "Medium"

    },
    {
      "id": 4,
      "question": "Which CSS property is used to change the text color of an element?",
      "options": ["font-color", "text-color", "color", "text-style"],
      "answer": "color",
      "category": "CSS",
      "difficulty": "Easy"
    },
    {
      "id": 5,
      "question": "Inside which HTML element do we put the JavaScript code?",
      "options": ["<script>", "<js>", "<javascript>", "<code>"],
      "answer": "<script>",
      "category": "JavaScript",
      "difficulty": "Easy"
    },
    {
      "id": 6,
      "question": "How do you write a comment in JavaScript?",
      "options": [
        "// This is a comment",
        "<!-- This is a comment -->",
        "# This is a comment",
        "** This is a comment"
      ],
      "answer": "// This is a comment",
      "category": "JavaScript",
      "difficulty": "Medium"
    },
    {
      "id": 7,
      "question": "Which method is used to output data in JavaScript?",
      "options": ["console.log()", "print()", "write()", "output()"],
      "answer": "console.log()",
      "category": "JavaScript",
      "difficulty": "Medium"
    },
    {
      "id": 8,
      "question": "Which HTML tag is used to create a hyperlink?",
      "options": ["<a>", "<link>", "<href>", "<url>"],
      "answer": "<a>",
      "category": "HTML",
      "difficulty": "Easy"
    },
    {
      "id": 9,
      "question": "Which property is used to change the background color in CSS?",
      "options": ["bgcolor", "color", "background-color", "background"],
      "answer": "background-color",
      "category": "CSS",
      "difficulty": "Easy"
    },
    {
      "id": 10,
      "question": "Which of the following is NOT a JavaScript data type?",
      "options": ["String", "Number", "Boolean", "Float"],
      "answer": "Float",
      "category": "JavaScript",
      "difficulty": "Hard"
    }
  ]
}

/* default data sending as a value to required components */
export const UserContext = React.createContext(); 
export const UserContextProvider = ({children}) => {
    return (
  
        <UserContext.Provider value={quizData}>     
            {children}
        </UserContext.Provider>
    )
}






/* export const UserContext = React.createContext()
  export const UserContextProvider = ({children}) => {
    return (
         <UserContest.Provider value={QuizData}>
         {children}
         </UserContest.Provider>

    )
    
    } 
   
    import {UserContextProvider} from "./context/userContext"
    
    */