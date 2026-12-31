
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchProduct = createAsyncThunk(
  'products/fetchProduct',
  async () => {
    const result = await axios.get(
      'https://api.sampleapis.com/futurama/episodes'
    )
    return result.data
  }
)

const productSlice = createSlice({
  name: 'products',

  initialState: {
    allProducts: [],
    loading: false,
    error: null,
    searchTerm: ''
  },

  reducers: {

    // Search Article
    searchArticle: (state, action) => {
      state.searchTerm = action.payload
    },

    // Delete API Article
    deleteProduct: (state, action) => {
      state.allProducts = state.allProducts.filter(
        item => item.id !== action.payload
      )
    },

    // Update API Article
    updateProduct: (state, action) => {
      const index = state.allProducts.findIndex(
        item => item.id === action.payload.id
      )

      if (index !== -1) {
        state.allProducts[index] = action.payload
      }
    }

  },

  extraReducers: (builder) => {

    builder
      .addCase(fetchProduct.pending, (state) => {
        state.loading = true
        state.error = null
      })

      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.loading = false
        state.allProducts = action.payload
      })

      .addCase(fetchProduct.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })

  }
})

export const {
  searchArticle,
  deleteProduct,
  updateProduct
} = productSlice.actions

export default productSlice.reducer
