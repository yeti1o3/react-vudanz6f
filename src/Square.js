import React, { useState, useEffect } from 'react';
import './SquareGame.css'; // Import the CSS file

const SquareGame = () => {
  const [randomNumber, setRandomNumber] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [message, setMessage] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);

  // Function to generate a new random number between 1 and 50
  const generateNewNumber = () => {
    const min = 1;
    const max = 50;
    const newNum = Math.floor(Math.random() * (max - min + 1)) + min;
    setRandomNumber(newNum);
    setUserInput('');
    setMessage('');
    setIsCorrect(false);
  };

  // Generate the first number when the component mounts
  useEffect(() => {
    generateNewNumber();
  }, []);

  const handleInputChange = (event) => {
    // Ensure the input is treated as a number string for comparison
    setUserInput(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const userGuess = Number(userInput);
    const correctSquare = randomNumber * randomNumber;

    if (userGuess === correctSquare) {
      setMessage('Correct! Moving to the next number.');
      setIsCorrect(true);
      // Automatically generate a new number after a short delay for better UX
      setTimeout(generateNewNumber, 2000);
    } else {
      setMessage(`Wrong! The correct answer was ${correctSquare}.`);
      setIsCorrect(false);
    }
  };

  return (
    <div className="game-container">
      <h1 className="title">Square Game</h1>
      <div className="card">
        <p className="question">
          What is the square of: <span className="number-display">{randomNumber}</span>?
        </p>
        
        <form onSubmit={handleSubmit} className="form-group">
          <input
            type="number"
            value={userInput}
            onChange={handleInputChange}
            placeholder="Enter your answer"
            className="input-box"
            // Disable input if the answer was correct and we're waiting for the next number
            disabled={isCorrect}
            aria-label="Your answer"
          />
          <button type="submit" className="submit-button" disabled={isCorrect}>
            Submit
          </button>
        </form>

        {message && (
          <div className={`message ${isCorrect ? 'correct' : 'incorrect'}`}>
            {message}
          </div>
        )}

        {!isCorrect && message && (
          <button onClick={generateNewNumber} className="next-button">
            Try a new number
          </button>
        )}
      </div>
    </div>
  );
};

export default SquareGame;
