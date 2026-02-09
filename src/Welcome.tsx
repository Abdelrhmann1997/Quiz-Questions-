import reactLogo from '../public/react.svg';

type WelcomeProps = {
  onStart: () => void;
};

const Welcome: React.FC<WelcomeProps> = ({ onStart }) => {
  return (
    <div className='flex flex-col items-center gap-6 text-center sm:gap-8'>
      <img src={reactLogo} className='w-50 sm:w-75' alt='' />
      <h1 className='font-bold text-2xl text-gray-800 sm:text-4xl'>React Knowledge Quiz</h1>
      <span className="text-lg font-semibold sm:text-3xl">Test your React expetise!</span>
      <button onClick={onStart} className='w-1/2 rounded-full bg-black px-4 py-2 text-white hover:opacity-80 sm:w-33 sm:text-xl' >Start Quiz</button>
    </div>
  )
}

export default Welcome