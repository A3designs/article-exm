
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Spinner
} from 'react-bootstrap'

import Header from '../components/Header'

import {
  fetchProduct,
  deleteProduct,
  updateProduct
} from '../Redux/slice/productSlice'

import {
  deleteArticle,
  updateArticle
} from '../Redux/slice/articleSlice'

function Home() {

  const dispatch = useDispatch()

  const {
    allProducts,
    loading,
    error,
    searchTerm
  } = useSelector(state => state.productReducer)

  const { articles } = useSelector(
    state => state.articleReducer
  )

  const [editArticle, setEditArticle] = useState(null)

  useEffect(() => {
    dispatch(fetchProduct())
  }, [dispatch])

  // Combine API and local articles
  const displayArticles = [
    ...(articles || []).slice().reverse().map(item => ({
      ...item,
      source: 'local'
    })),

    ...(allProducts || []).map(item => ({
      ...item,
      description: item.desc,
      season: item.season || '',
      episodeNumber: item.number,
      source: 'api'
    }))
  ]

  // Search
  const filteredArticles = displayArticles.filter(item =>
    item.title?.toLowerCase().includes(searchTerm || '')
  )

  // Delete
  const handleDelete = (article) => {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this article?'
    )

    if (confirmDelete) {

      if (article.source === 'local') {
        dispatch(deleteArticle(article.id))
      } else {
        dispatch(deleteProduct(article.id))
      }

      alert('Article Deleted Successfully!')
    }
  }

  // Edit
  const handleEdit = (article) => {
    setEditArticle({ ...article })
  }

  // Input Change
  const handleChange = (e) => {
    setEditArticle({
      ...editArticle,
      [e.target.name]: e.target.value
    })
  }

  // Update
  const handleUpdate = (e) => {
    e.preventDefault()

    if (editArticle.source === 'local') {

      const { source, ...updatedArticle } = editArticle

      dispatch(updateArticle(updatedArticle))

    } else {

      const updatedArticle = {
        id: editArticle.id,
        title: editArticle.title,
        desc: editArticle.description,
        season: editArticle.season,
        number: editArticle.episodeNumber
      }

      dispatch(updateProduct(updatedArticle))
    }

    setEditArticle(null)

    alert('Article Updated Successfully!')
  }

  return (
    <>
      <Header insideHome />

      <Container fluid className="mt-5">

        {/* Edit Form */}
        {editArticle && (

          <Container className="mb-5">

            <h3 className="mb-3">Edit Article</h3>

            <Form onSubmit={handleUpdate}>

              <Form.Group className="mb-3">
                <Form.Label>Title</Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  value={editArticle.title}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="description"
                  value={editArticle.description || ''}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Season</Form.Label>
                <Form.Control
                  type="number"
                  name="season"
                  value={editArticle.season || ''}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Episode Number</Form.Label>
                <Form.Control
                  type="number"
                  name="episodeNumber"
                  value={editArticle.episodeNumber || ''}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Button
                type="submit"
                variant="success"
                className="me-2"
              >
                Update Article
              </Button>

              <Button
                variant="secondary"
                onClick={() => setEditArticle(null)}
              >
                Cancel
              </Button>

            </Form>

          </Container>
        )}

        {/* Loading */}
        {loading ? (

          <div className="text-center mt-5">
            <Spinner animation="border" variant="warning" />
          </div>

        ) : error ? (

          <h5 className="text-center mt-5">
            Something went wrong: {error}
          </h5>

        ) : (

          <Row>

            {filteredArticles.map(article => (

              <Col
                className="m-3"
                key={`${article.source}-${article.id}`}
              >

                <Card style={{ width: '18rem' }}>

                  <Card.Body>

                    <Card.Title style={{ color: 'orange' }}>
                      {article.title}
                    </Card.Title>

                    <Card.Text>
                      {article.description}
                    </Card.Text>

                    <Card.Text style={{
                      color: 'red',
                      fontWeight: 'bold'
                    }}>
                      S/E: {article.season || 'N/A'} / {article.episodeNumber}
                    </Card.Text>

                    <Button
                      variant="warning"
                      className="me-2"
                      onClick={() => handleEdit(article)}
                    >
                      Edit
                    </Button>

                    <Button
                      variant="danger"
                      onClick={() => handleDelete(article)}
                    >
                      Delete
                    </Button>

                  </Card.Body>

                </Card>

              </Col>

            ))}

            {filteredArticles.length === 0 && (
              <h5 className="text-center mt-4">
                No Articles Found
              </h5>
            )}

          </Row>

        )}

      </Container>
    </>
  )
}

export default Home
