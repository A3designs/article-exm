
import { createSlice } from '@reduxjs/toolkit'

const articleSlice = createSlice({

  name: 'articles',

  initialState: {
    articles: []
  },

  reducers: {

    // Add Article
    addArticle: (state, action) => {
      state.articles.push(action.payload)
    },

    // Delete Article
    deleteArticle: (state, action) => {
      state.articles = state.articles.filter(
        item => item.id !== action.payload
      )
    },

    // Update Article
    updateArticle: (state, action) => {
      const index = state.articles.findIndex(
        item => item.id === action.payload.id
      )

      if (index !== -1) {
        state.articles[index] = action.payload
      }
    }

  }
})

export const {
  addArticle,
  deleteArticle,
  updateArticle
} = articleSlice.actions

export default articleSlice.reducer
