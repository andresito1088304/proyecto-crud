import React from 'react';
import AsignaturaCrud from './components/AsignaturaCrud';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';

const App: React.FC = () => {
  return (
    <div className="App">
      <AsignaturaCrud />
    </div>
  );
};

export default App;