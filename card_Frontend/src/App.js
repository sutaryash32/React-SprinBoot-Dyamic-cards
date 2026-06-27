
import AddCard from "./components/AddCard";
import CardList from "./components/CardList";
import CardsProvider from "./context/CardsProvider";

function App() {
  return (
    <CardsProvider>
      <AddCard/>
      <CardList/>
    </CardsProvider>
  );
}

export default App;
