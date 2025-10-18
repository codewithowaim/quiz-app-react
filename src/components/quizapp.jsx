import { useState } from "react";
export default function QuizApp() {
  const questions = [
    {
      questionText: "What is the capital of France?",
      options: ["Berlin", "Madrid", "Paris", "Lisbon"],
      answer: "Paris",
    },
    {
      questionText: "Who is CEO of Tesla?",
      options: ["Jeff Bezos", "Elon Musk", "Bill Gates", "Tony Stark"],
      answer: "Elon Musk",
    },
    {
      questionText: "The iPhone was created by which company?",
      options: ["Apple", "Intel", "Amazon", "Microsoft"],
      answer: "Apple",
    },
    {
      questionText: "How many Harry Potter books are there?",
      options: ["1", "4", "6", "7"],
      answer: "7",
    },
    {
      questionText: "What is the largest planet in our solar system?",
      options: ["Earth", "Jupiter", "Saturn", "Mars"],
      answer: "Jupiter",
    }
  ];
  const [currentQuesIndex, setCurrentQuesIndex] = useState(0);
  const [score, setScore] = useState(0);
  let ques = questions[currentQuesIndex];
  let checkAnswer = (selectedOption) => {
    if (selectedOption === ques.answer) {
      setScore(score + 1);
      setCurrentQuesIndex(currentQuesIndex + 1);
    } else {
      setCurrentQuesIndex(currentQuesIndex + 1);
    }
    
  };
  return (
    <div>
      {(currentQuesIndex < questions.length)?
        <div>
         <h2>{ques.questionText}</h2>
         <div className="option-box">
           {ques.options.map((option, index) => {
             return (
               <button onClick={() => checkAnswer(option)} key={index}>
                 {option}
               </button>
             );
           })}
         </div>
          </div>   
        :
        <div>
          <h2>Your Score: {score} / {questions.length}</h2>
          <button onClick={() => {
            setCurrentQuesIndex(0);
            setScore(0);
          }}>Restart Quiz</button>

        </div>
      }
      
    </div>
  );
}
