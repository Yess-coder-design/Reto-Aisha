import React from 'react';
import './index.css'; // Asegúrate de que tu archivo CSS principal está importado.
import { HospitalHeader } from './Components/Header';
import { MyReports } from './Components/MyReports';

function App() {
  return (
    <div>
      <HospitalHeader />
      <MyReports />
    </div>
  );
}

export default App;

