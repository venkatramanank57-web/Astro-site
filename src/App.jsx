import Hero from './components/Hero';
import Services from './components/Services';
import Zodiac from './components/Zodiac';
import MarriageForm from './components/MarriageForm';
import BabyForm from './components/BabyForm';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Hero />
      <Services />
      <Zodiac />
      <MarriageForm />
      <BabyForm />
      <Footer />
    </div>
  );
}

export default App;