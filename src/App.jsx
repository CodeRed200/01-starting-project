import componentImg from './assets/components.png';
import {CORE_CONCEPTS } from './data.js';
import Header from './components/Header/Header.jsx'; // from Header.jsx, import the Header component
import CoreConcepts from './components/CoreConcept.jsx'; // from CoreConcept.jsx, import the CoreConcepts component 
import TabButton from './components/TabButton.jsx'; // from TabButton.jsx, import the TabButton component


function App() {
  return (
    <div>
      <Header />
      <main>
        <section id="core-concepts">
        <h2>Time to get started!</h2>
        <ul>
          <CoreConcepts {...CORE_CONCEPTS[0]} />
          <CoreConcepts 
           title={CORE_CONCEPTS[1].title}
           description={CORE_CONCEPTS[1].description}
           image={CORE_CONCEPTS[1].image} />
          <CoreConcepts 
           title={CORE_CONCEPTS[2].title}
           description={CORE_CONCEPTS[2].description}
           image={CORE_CONCEPTS[2].image} />
            <CoreConcepts 
           title={CORE_CONCEPTS[3].title}
           description={CORE_CONCEPTS[3].description}
           image={CORE_CONCEPTS[3].image} />
     
        </ul>
        </section>
        <section id="examples">
          <h2>Examples</h2>
          <menu>
            <TabButton>Components</TabButton>
            <TabButton>JSX</TabButton>
            <TabButton>Props</TabButton>
            <TabButton>State</TabButton>

          </menu>
        </section>
      </main>
    </div>
  );
}

export default App;
