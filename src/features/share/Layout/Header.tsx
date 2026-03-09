import { Navbar, Container } from 'react-bootstrap';
import { type HeaderProps } from '../interfaces/layout.interface';

/** Componente compartido de cabecera con logo y menú de navegación **/
export default function Header({ text }: HeaderProps) {
  return (
    <Navbar variant="dark" expand={false} className="shadow-sm mb-3" style={{ backgroundColor: '#3b82f6' }}>
      <Container fluid className="justify-content-start">
        <Navbar.Toggle aria-controls="offcanvasNavbar" className="me-3 border-0" />
        <Navbar.Brand href="#" className="mb-0 h1">
          {text}
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
}
