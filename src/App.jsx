import { useState } from 'react';
import './App.css';

const colorSequence = [
  '#ec4899', // pink-500
  '#8b5cf6', // violet-500
  '#3b82f6', // blue-500
  '#10b981', // emerald-500
  '#f59e0b', // amber-500
  '#ef4444', // red-500
  '#14b8a6', // teal-500
  '#f43f5e', // rose-500
  '#6366f1', // indigo-500
];

function App() {
  const [buttonColors, setButtonColors] = useState(Array(9).fill(null));
  const [colorIndex, setColorIndex] = useState(0);

  const handleButtonClick = (index) => {
    // If the button already has a color, do nothing
    if (buttonColors[index] !== null) return;

    // If we have run out of colors, optionally wrap around or just stop
    // Assuming we just assign the next color, if sequence ends we can wrap around or cap it.
    // The instructions say "Assign the next color in sequence from the colors list".
    // Let's wrap around just in case, though we have 9 buttons and 9 colors.
    const currentColor = colorSequence[colorIndex % colorSequence.length];

    const newButtonColors = [...buttonColors];
    newButtonColors[index] = currentColor;
    setButtonColors(newButtonColors);
    setColorIndex(colorIndex + 1);
  };

  const handleReset = () => {
    setButtonColors(Array(9).fill(null));
    setColorIndex(0);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="title">Color Grid</h1>
        <p className="subtitle">Click the tiles to reveal the next color in the sequence.</p>
      </header>

      <main className="grid-container">
        <div className="button-grid">
          {buttonColors.map((color, index) => (
            <button
              key={index}
              className={`grid-button ${color ? 'active' : ''}`}
              style={{ backgroundColor: color || 'var(--button-bg)' }}
              onClick={() => handleButtonClick(index)}
              disabled={color !== null}
              aria-label={`Grid button ${index + 1}`}
            >
              {/* Optional: Add a subtle inner shadow or content if desired */}
            </button>
          ))}
        </div>
        
        {colorIndex >= 9 && (
          <div className="reset-container">
            <button className="reset-button" onClick={handleReset}>
              Reset Grid
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
