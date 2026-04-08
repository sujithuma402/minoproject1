import { useState } from 'react'
import ProductCard from './productcard'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <ProductCard title="Laptop" price={50000}
      inStock={true}/>
      <ProductCard title="Mobile" price={20000}
      inStock={false}/>
    </div>
    </>
  );
}

export default App;
    
      