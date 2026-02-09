import Welcome from './Welcome';
import Resuit from './Resuit';
import QuizQuestion from './QuizQuestion';
import questions from './questions';
import { useState } from 'react';

function App() {

  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [showWelcome, setShowWelcome] = useState<boolean>(true);

  const handleAnswer = (isCorrect: boolean): void => {
    const newAnswers = [...answers, isCorrect ? 1 : 0];
    setAnswers(newAnswers);
    if(currentQuestion >= questions.length - 1){
      setShowResult(true)
    }else{
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const startTest = () => setShowWelcome(false);
  const restartTest = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
    setShowWelcome(true);
  }

  return (
    <>
      <div className="flex min-h-screen items-center justify-center bg-linear-to-r from-slate-800 to-gray-950">
        <div className="m-5 w-full max-w-xl rounded-3xl bg-white p-5 shadow-lg md:m-10 md:p-10">
          {showWelcome && <Welcome  onStart={startTest}/>}
          {!showWelcome && !showResult && (<QuizQuestion  question={questions[currentQuestion]}  questionNumber={currentQuestion + 1}  onAnswer={handleAnswer} />)}
          {showResult && <Resuit  answers={answers}  restartTest={restartTest}/>}
        </div>
      </div>
    </>
  )
}

export default App
