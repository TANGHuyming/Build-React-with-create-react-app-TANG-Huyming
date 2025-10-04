import Menu from './components/Menu';
import data from './data/recipes.json';

function App() {
  return (
    <div className="App">
      <Menu props={data}/>
    </div>
  );
}

export default App;
