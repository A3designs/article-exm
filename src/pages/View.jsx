
import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { Button } from 'react-bootstrap'
import { FaCartPlus, FaHeart } from 'react-icons/fa6'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { addToCart } from '../Redux/slice/cartSlice'
import { addToWishlist } from '../Redux/slice/wishlistSlice'



function View() {
  const {id}=useParams()
  
  const [product,setProduct]=useState({})
  const{wishlist}=useSelector(state=>state.wishlistReducer)
  const cart=useSelector(state=>state.cartReducer)
  const dispatch=useDispatch()

  useEffect(()=>{
    const allProduct=JSON.parse(localStorage.getItem("allProducts"))
    setProduct(allProduct.find(item=>item.id==id))
  },[])


  const handleWishlist=(product)=>{
    const exisitingProduct=wishlist.find(item=>item.id==product.id)
    if(exisitingProduct){
      alert("Item already exist...")
    }else{
      dispatch(addToWishlist(product))
      alert("Product added")
    }
  }

  const handleCart=(product)=>{
  const exisitingProduct=cart.find(item=>item.id==product.id)
    if(exisitingProduct){
      dispatch(addToCart(product))
      alert("Product Added...")
    }else{
      dispatch(addToCart(product))
      alert("Product Added...")
    }
  }

  
  

  return (
    <div>
      <Header />

      <div style={{ marginTop: "100px" }}>
        <div className='row w-100 container'>

          <div className='col-lg-4 mt-5'>
            <img
              src={product.thumbnail}
              alt=""
              className='w-100'
            />
          </div>

          <div className='col-lg-2 mt-5'></div>

          <div className='col-lg-6 mt-5'>
            <p>pid: {id}</p>

            <h1>{product.title}</h1>

            <p>{product.description}</p>

            <h3>
              Price:
              <span className='text-danger'>{product.price}</span>
            </h3>

            <div className='d-flex justify-content-between'>
              <Button className='btn btn-info-rounded' onClick={()=>handleWishlist(product)}>
                Wishlist <FaHeart className='text-danger' />
              </Button>

              <Button className='btn btn-info-rounded' onClick={()=>handleCart(product)}>
                Cart <FaCartPlus className='text-success' />
              </Button>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default View
