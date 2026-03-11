
import Products from './components/Products.jsx';

function App(){
  return(
    <div className="bg-teal-300 min-h-screen p-10">
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        Product Store
      </h1>

      <Products />
    </div>
  )
}

export default App;