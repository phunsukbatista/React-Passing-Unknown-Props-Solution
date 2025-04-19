import React from 'react';
import Button from './components/Button';

function App() {
  return (
    <div className="App">
      <h1>Custom Button with Dynamic Props</h1>
      <Button
        style={{ backgroundColor: 'blue', color: 'white', padding: '10px' }}
        onClick={() => alert('Button clicked!')}
      >
        Click Me
      </Button>

      <Button
        disabled
        style={{ backgroundColor: 'gray', color: 'darkgray', padding: '10px' }}
      >
        Disabled Button
      </Button>

      <Button
        style={{ backgroundColor: 'green', color: 'white', padding: '10px' }}
        onClick={() => alert('Another Button clicked!')}
      >
        Another Button
      </Button>
    </div>
  );
}

export default App;
