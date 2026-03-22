import { use, useState, useEffect } from 'react'
import { useNavigate} from 'react-router-dom'
import { useParams } from 'react-router-dom'
import { getProductById } from '../data/product'


const ProductDetails = () => {
    const {id} = useParams()

    const [product, setProduct] =useState(null);

    const navigate = useNavigate();

    useEffect(()=>{
        const foundProduct = getProductById(id);
        if(!foundProduct){
            navigate('/not-found');
        } else {
            setProduct(foundProduct);
        }
    }, [] );

    if(!product){
        return <div>Loading...</div>;
    }

    return(
        <div className="page">
            <div className="container">
                <div className="product-details">
                    <div className="product-image">
                        <img src={product?.image} alt={product?.name} />
                    </div>
                    <div className="product-detail-content">
                        <h1 className="product-detail-name">{product.name}</h1>
                        <p className="product-detail-price">${product.price}</p>
                        <p className="product-detail-description">{product.description}</p>
                        <button className="btn btn-primary"> Add to cart</button>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default ProductDetails