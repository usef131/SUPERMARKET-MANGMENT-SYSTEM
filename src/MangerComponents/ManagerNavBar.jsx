import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from "react-router-dom";
import { useAuth } from "../Context/AuthContext.jsx";
function Navigation() {


    const {Logout} = useAuth();

        const handleLogout = () => {
                Logout();
            }

    return (
        <>
            <Navbar bg="dark" data-bs-theme="dark">
                <Container>
                    <Navbar.Brand as={Link} to="/ManagerHomePage">
                        <i className='fa-brands fa-react'></i> SuperMarket
                    </Navbar.Brand>
                    <Nav className="ms-auto">
                        <Nav.Link as={Link} to="/ManagerHomePage"><i className="bi bi-house me-2"></i>Home</Nav.Link>
                         <Nav.Link as={Link} to="/add-product"><i className="bi bi-plus-circle me-2"></i>Add Product</Nav.Link>
                        <Nav.Link as={Link} to="/delete-product"><i className="bi bi-trash me-2"></i>Delete Product</Nav.Link>
                        <Nav.Link as={Link} to="/update-product-page"><i className="bi bi-pencil me-2"></i>Update Product</Nav.Link>
                        <Nav.Link href="#" onClick={handleLogout}><i className="bi bi-box-arrow-right me-2"></i>Logout</Nav.Link>
                    </Nav>
                </Container>
            </Navbar>
        </>
    );
}

export default Navigation;