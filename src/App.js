import React from 'react';
import Main from './components/Main/Main';
import { cardsData } from './data'; // Імпорт масиву з файлу data.js

function App() {
  return (
    <div className="App">
      <h1 style={{ textAlign: 'center', margin: '20px 0' }}>Галерея карток</h1>
      <Main items={cardsData} />
    </div>
  );
}

export default App;