import Card from "./Components/Card.jsx";
import Navbar from "./Components/Navbar.jsx";
import Prop from "./Components/Prop.jsx";
const App = () => {
  return (
        <div>
            {/*<Navbar/>*/}
          {/*<Card/>*/}
            <Prop user ='Rohit' age={20}/>
            <Prop/>
            <Prop/>
        </div>
  )
}
export default App;