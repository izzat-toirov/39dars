import { memo } from 'react';
import Hero from './components/Hero';

const App = () => {
  return (
    <div className="App">
     <Hero/>
    </div>
  );
};

export default memo(App);