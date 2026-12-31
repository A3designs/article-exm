
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Form, Button, Container } from 'react-bootstrap'
import { addArticle } from '../Redux/slice/articleSlice'
import Header from '../components/Header'
import { useNavigate } from 'react-router-dom'

function AddArticle() {

  const dispatch = useDispatch()
  const navigate =useNavigate()

  const [article, setArticle] = useState({
    title: '',
    description: '',
    season: '',
    episodeNumber: ''
  })

  const handleChange = (e) => {
    setArticle({
      ...article,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    dispatch(addArticle({
      ...article,
      id: Date.now()
    }))

    alert('Article Added Successfully!')

    setArticle({
      title: '',
      description: '',
      season: '',
      episodeNumber: ''
    })
    navigate('/')
  }

  return (
    <>
      <Header />

      <Container className="mt-5">

        <h3 className="mb-4">Add New Article</h3>

        <Form onSubmit={handleSubmit}>

          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={article.title}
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
              value={article.description}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Season</Form.Label>
            <Form.Control
              type="number"
              name="season"
              value={article.season}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Episode Number</Form.Label>
            <Form.Control
              type="number"
              name="episodeNumber"
              value={article.episodeNumber}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Button type="submit" variant="primary">
            Add Article
          </Button>

        </Form>

      </Container>
    </>
  )
}

export default AddArticle
