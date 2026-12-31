import React from 'react'
import Header from '../components/Header'
import Card from 'react-bootstrap/Card';
import { FaCartPlus, FaHeart } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { Button, Col, Row } from 'react-bootstrap';
import { MdDeleteForever } from 'react-icons/md';
import { useDispatch, useSelector } from 'react-redux';
import { removeWishlist } from '../Redux/slice/wishlistSlice';
import { addToCart } from '../Redux/slice/cartSlice';





function WishList() {
  const dispatch=useDispatch()
  const { wishlist } = useSelector(state => state.wishlistReducer)

  const handleAddCart=(product)=>{
    dispatch(addToCart(product))
    dispatch(removeWishlist(product.id))
  }
  return (
    <>
      <Header />
      <div style={{ marginTop: "100px" }} className='container-fluid'>
        <Row>
          {wishlist.length > 0 ? wishlist.map(product => (
            <Col className='m-3'>
              <Card style={{ width: '18rem' }}>
                <Link to={'/view/:id'}><Card.Img variant="top" src={product.thumbnail} /></Link>
                <Card.Body>
                  <Card.Title>{product.title.slice(0, 15)}</Card.Title>
                  <Card.Text>
                    {product.description.slice(0, 30)}
                  </Card.Text>
                  <div className='d-flex justify-content-between'>
                    <Button className='btn btn-light' onClick={()=>dispatch(handleAddCart(product))}><FaCartPlus style={{ color: "red", fontWeight: "solid" }} /></Button>
                    <Button className='btn btn-light' onClick={()=>dispatch(removeWishlist(product.id))}><MdDeleteForever style={{ color: "orange", fontWeight: "solid" }} /></Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          )) :
            <div className='text-center'>
              <img src="https://www.krosfitsports.com/public/empty-cart.gif" alt="" />
              <h1 className='text-danger mt-2'> You'r wishlist is empty</h1>
            </div>
          }
        </Row>
      </div>
    </>
  )
}

export default WishList
