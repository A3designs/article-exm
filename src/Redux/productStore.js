
import { configureStore } from '@reduxjs/toolkit'

import productSlice from './slice/productSlice'
import articleSlice from './slice/articleSlice'

const productStore = configureStore({

  reducer: {
    productReducer: productSlice,
    articleReducer: articleSlice
  }

})

export default productStore
