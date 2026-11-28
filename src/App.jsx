import useFetch from './Usefetch'
import useLocalStorage from './UseLocalStorage'
import './App.css'

function App() {
  const { data: products, loading } = useFetch('https://fakestoreapi.com/products?limit=3')
  const [cart, setCart] = useLocalStorage('my-cart', [])

  const addToCart = (product) => {
    setCart([...cart, product])
  }

  const clearCart = () => {
    setCart([])
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  if (loading) return <h1 className="loading">Loading...</h1>

  return (
    <div className="app">
      <h1 className="title">My Shop </h1>

      <div className="products">
        {products.map(p => (
          <div key={p.id} className="card">
            <img src={p.image} className="card-img" alt={p.title} />
            <h3 className="card-name">{p.title.slice(0, 20)}...</h3>
            <p className="card-price">₹{Math.round(p.price * 80)}</p>
            <button className="add-btn" onClick={() => addToCart(p)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="cart">
        <h2 className="cart-title">Cart ({cart.length})</h2>
        {cart.length === 0 ? (
          <p className="empty">Cart is empty </p>
        ) : (
          <>
            {cart.map((item, index) => (
              <p key={index} className="cart-item">
                {item.title.slice(0, 20)}... - ₹{Math.round(item.price * 80)}
              </p>
            ))}
            <h3 className="total">Total: ₹{Math.round(total * 80)}</h3>
            <button className="clear-btn" onClick={clearCart}>Clear Cart</button>
          </>
        )}
      </div>
    </div>
  )
}

export default App