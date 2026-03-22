import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { getProductById } from "../data/product"
import { Link } from "react-router-dom"

const CheckOut = () => {
    const { cartItems, addToCart, decreaseQuantity, removeFromCart } = useContext(CartContext)

    // Calculate total price
    const totalPrice = cartItems.reduce((total, item) => {
        const product = getProductById(item.id)
        return total + (product ? product.price * item.quantity : 0)
    }, 0)

    if (cartItems.length === 0) {
        return (
            <div className="page">
                <div className="container" style={{ textAlign: "center", paddingTop: "4rem" }}>
                    <h1 className="page-title">Your Cart is Empty</h1>
                    <p style={{ fontSize: "1.1rem", marginBottom: "2rem", color: "#666" }}>Looks like you haven't added anything to your cart yet.</p>
                    <Link to="/" className="btn btn-primary" style={{ display: "inline-block", padding: "0.75rem 2rem" }}>Continue Shopping</Link>
                </div>
            </div>
        )
    }

    return (
        <div className="page" style={{ paddingBottom: '4rem' }}>
            <div className="container">
                <h1 className="page-title" style={{ marginBottom: "2rem", borderBottom: "2px solid #eaeaea", paddingBottom: "1rem" }}>Shopping Cart</h1>
                
                <div className="checkout-content" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 350px', gap: '2rem', alignItems: 'start' }}>
                    <div className="cart-items" style={{ background: '#fff', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                        {cartItems.map((item) => {
                            const product = getProductById(item.id)
                            if (!product) return null

                            return (
                                <div key={item.id} className="cart-item" style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #f0f0f0', paddingBottom: '1.5rem' }}>
                                    <img src={product.image} alt={product.name} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px', marginRight: '1.5rem', border: '1px solid #eaeaea' }} />
                                    
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.2rem', color: '#333' }}>{product.name}</h3>
                                        <p style={{ margin: 0, fontWeight: 'bold', color: '#e53e3e', fontSize: '1.1rem' }}>${product.price.toFixed(2)}</p>
                                    </div>
                                    
                                    <div className="cart-item-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginLeft: 'auto' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', background: '#f8f9fa', borderRadius: '8px', padding: '0.25rem' }}>
                                            <button 
                                                style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', border: '1px solid #ddd', borderRadius: '6px', cursor: 'pointer', fontSize: '1.2rem', fontWeight: 'bold', color: '#555' }}
                                                onClick={() => decreaseQuantity(item.id)}
                                            >
                                                -
                                            </button>
                                            
                                            <span style={{ fontSize: '1.1rem', fontWeight: 'bold', minWidth: '40px', textAlign: 'center', color: '#333' }}>
                                                {item.quantity}
                                            </span>
                                            
                                            <button 
                                                style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', border: '1px solid #ddd', borderRadius: '6px', cursor: 'pointer', fontSize: '1.2rem', fontWeight: 'bold', color: '#555' }}
                                                onClick={() => addToCart(item.id)}
                                            >
                                                +
                                            </button>
                                        </div>
                                        
                                        <button 
                                            style={{ marginLeft: '1rem', padding: '0.5rem 1rem', background: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', transition: 'background 0.2s' }} 
                                            onClick={() => removeFromCart(item.id)}
                                            onMouseOver={(e) => e.target.style.background = '#fecaca'}
                                            onMouseOut={(e) => e.target.style.background = '#fee2e2'}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                    
                    <div className="checkout-summary" style={{ position: 'sticky', top: '2rem', padding: '2rem', background: '#f8f9fa', borderRadius: '12px', height: 'fit-content', border: '1px solid #eaeaea', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                        <h2 style={{ marginTop: 0, marginBottom: '1.5rem', borderBottom: '2px solid #eaeaea', paddingBottom: '1rem', color: '#333' }}>Order Summary</h2>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', margin: '1rem 0', color: '#555' }}>
                            <span>Subtotal</span>
                            <span style={{ fontWeight: '600' }}>${totalPrice.toFixed(2)}</span>
                        </div>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', margin: '1rem 0', color: '#555' }}>
                            <span>Shipping</span>
                            <span style={{ color: '#059669', fontWeight: 'bold' }}>Free</span>
                        </div>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 'bold', margin: '1.5rem 0 2rem', borderTop: '2px solid #eaeaea', paddingTop: '1.5rem', color: '#111' }}>
                            <span>Total</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        
                        <button className="btn btn-primary" style={{ width: '100%', fontSize: '1.1rem', padding: '1rem', borderRadius: '8px', cursor: 'pointer' }}>
                            Proceed to Checkout
                        </button>
                        
                        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                            <Link to="/" style={{ color: '#666', textDecoration: 'none', fontSize: '0.95rem' }}>← Continue Shopping</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CheckOut