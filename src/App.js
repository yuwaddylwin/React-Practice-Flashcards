import './App.css';
import { useState } from 'react';

const questions = [
  {
    id: 1,
    question: "What language is React based on?",
    answer: "JavaScript",
  },
  {
    id: 2,
    question: "What is JSX?",
    answer: "A syntax extension for JavaScript that looks like HTML and is used in React.",
  },
  {
    id: 3,
    question: "What is a component in React?",
    answer: "A reusable piece of UI, written as a function or class, that returns JSX.",
  },
  {
    id: 4,
    question: "What is the difference between functional and class components?",
    answer: "Functional components are simpler and use hooks, while class components use lifecycle methods and state with 'this'.",
  },
  {
    id: 5,
    question: "What is the virtual DOM?",
    answer: "A lightweight copy of the real DOM that React uses to optimize updates.",
  },
  {
    id: 6,
    question: "What is the purpose of useState?",
    answer: "It lets you add and manage state in functional components.",
  },
  {
    id: 7,
    question: "What does useEffect do?",
    answer: "It allows you to perform side effects like fetching data, subscriptions, or updating the DOM.",
  },
  {
    id: 8,
    question: "What is props in React?",
    answer: "Props are inputs to components used to pass data from parent to child components.",
  },
  {
    id: 9,
    question: "What is lifting state up?",
    answer: "When state is moved to a common ancestor component so it can be shared between child components.",
  },
  {
    id: 10,
    question: "What is React Router used for?",
    answer: "It enables navigation between different components/pages in a React app.",
  },
  {
    id: 11,
    question: "What is the purpose of useRef in React?",
    answer: "It provides a way to persist values across renders without causing re-renders, often used for accessing DOM elements directly.",
  },
  {
    id: 12,
    question: "What is context in React?",
    answer: "Context allows you to share values between components without explicitly passing props through every level of the tree.",
  },
  {
    id: 13,
    question: "What is a higher-order component (HOC)?",
    answer: "A function that takes a component and returns a new component with added functionality.",
  },
  {
    id: 14,
    question: "What are controlled components in React?",
    answer: "Components where form input values are controlled by React state instead of the DOM.",
  },
  {
    id: 15,
    question: "What are uncontrolled components in React?",
    answer: "Components where form data is handled by the DOM itself rather than React state.",
  },
  {
    id: 16,
    question: "What is Redux used for?",
    answer: "A state management library that helps manage and centralize application state across components.",
  },
  {
    id: 17,
    question: "What is the difference between state and props?",
    answer: "Props are external inputs passed to a component, while state is internal data managed within the component.",
  },
  {
    id: 18,
    question: "What is lazy loading in React?",
    answer: "A technique to load components or resources only when they are needed, improving performance.",
  },
  {
    id: 19,
    question: "What is React.memo?",
    answer: "A higher-order component that memoizes a component so it only re-renders when its props change.",
  },
  {
    id: 20,
    question: "What is the difference between useMemo and useCallback?",
    answer: "useMemo memoizes the result of a calculation, while useCallback memoizes a function definition.",
  }
];

  

export default function App() {
    return (
      <div>
        <Header/>
        <Flashcards/>
      </div>
    )
  }
  
function Header(){
  return <h1>Test your React Skill</h1>
}
function Flashcards(){
    const [selectedId, setSelectedID] = useState(null);

    function handleClick(id){
        setSelectedID(id !== selectedId ? id : null)
    }

    return (
        <div className="flashcards-container">
          {questions.map((i) => (

            <div key={i.id} 

            onClick={() => handleClick(i.id)}

            className={`flashcard ${i.id === selectedId ? "answer" : ""}`}>

              <p>{i.id === selectedId ? i.answer : i.question}</p>
            </div>
          ))}
        </div>
      );
}



