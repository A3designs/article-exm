
import { Navbar, Container, Form } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { FaBookOpenReader, FaNewspaper } from 'react-icons/fa6'
import { useDispatch } from 'react-redux'
import { searchArticle } from '../Redux/slice/productSlice'

function Header({ insideHome }) {

  const dispatch = useDispatch()

  return (
    <Navbar expand="lg" className="bg-dark">
      <Container>

        <Navbar.Brand>
          <Link
            to="/"
            style={{
              textDecoration: 'none',
              fontSize: '30px',
              color: 'red',
              fontWeight: 'bold'
            }}
          >
            <FaBookOpenReader /> Article
          </Link>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse
          id="basic-navbar-nav"
          className="justify-content-end"
        >

          {insideHome && (
            <Form.Control
              type="text"
              placeholder="Search Article"
              onChange={e =>
                dispatch(searchArticle(e.target.value.toLowerCase()))
              }
              className="w-25"
            />
          )}

          <Link
            to="/add-article"
            className="text-white text-decoration-none ms-3" style={{color:"red"}}
          ><FaNewspaper className='ms-2 me-2'/>
            Add Article
          </Link>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  )
}

export default Header
