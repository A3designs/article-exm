import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { MdDeleteForever } from 'react-icons/md'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, emptyCart, increment, removeCart } from '../Redux/slice/cartSlice'
import Swal from 'sweetalert2'




function Carts() {
  const dispatch = useDispatch()
  const cart = useSelector(state => state.cartReducer)
  const navigate = useNavigate()
  const [total, setTotal] = useState(0)

  useEffect(() => {
    if (cart.length > 0) {
      setTotal(cart.map((item) => item.totalPrice).reduce((p1, p2) => p1 + p2))
    } else {
      setTotal(0)
    }
  }, [cart])

  const checkOut = () => {
    setTimeout(() => {
      Swal.fire({
        title: "Order placed... Thank you for purchasing!",
        icon: "success",
        draggable: true
      });
      dispatch(emptyCart())
      navigate('/')
    }, 1000)
  }
  // console.log(tot);

  return (
    <>
      <Header />
      <div style={{ marginTop: "100px" }}>
        {cart.length > 0 ?
          <div className="container-fluid row w-100">
            <div className="col-lg-1"></div>
            <div className="col-lg-6">
              <div className='card rounded mt-3 p-3'>
                <table className='mt-2'>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Title</th>
                      <th>Image</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map(item => (

                      <tr>
                        <td className='p-4'></td>
                        <td>{item.title}</td>
                        <td><img src={item.thumbnail} height={"150px"} alt="dd" /></td>
                        <td><button className='btn text-danegr fw-bolder' onClick={() => dispatch(decrement(item.id))}>-</button>
                          <input type="text" name="" id="" value={item.quantity} className='text-center' style={{ width: "25%" }} />
                          <button className='btn text-success fw-bolder' onClick={() => dispatch(increment(item.id))}>+</button></td>
                        <td className='text-danger'>{item.totalPrice}</td>
                        <td><button className='btn' onClick={() => dispatch(removeCart(item.id))}><MdDeleteForever className='text-danger' /></button></td>
                      </tr>

                    ))}
                  </tbody>
                </table>
                <div className='d-flex justify-content-between mt-2'>
                  <button className='btn btn-danger' onClick={() => dispatch(emptyCart())}>Empty Cart</button>
                  <Link to={'/'} className='btn btn-warning'>Shop More</Link>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className='card shadow p-5'>
                <h1>Cart Summary</h1>
                <h2>Total Products: <span></span></h2>
                <h3>Total Price : <span className='text-danger'>{total}</span></h3>
              </div>
              <div className='d-grid m-2'>
                <button className='btn btn-success rounded' onClick={checkOut}>Checkout</button>
              </div>
            </div>
            <div className="col-lg-1"></div>
          </div> :
          <div className='text-center'>
            <img src="https://www.krosfitsports.com/public/empty-cart.gif" alt="" />
            <h1 className='text-danger mt-2'> You'r wishlist is empty</h1>
          </div>
        }
      </div>
    </>
  )
}

export default Carts
