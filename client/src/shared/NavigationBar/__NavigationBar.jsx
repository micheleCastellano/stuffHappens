import {
  NavLink as RouterNavLink,
  Link as RouterLink,
  useLocation,
} from "react-router";
import { Container, Navbar, Nav, NavDropdown } from "react-bootstrap";

export default function __NavigationBar(props) {
  const { isAuthenticated, user, handleLogout } = props;
  const location = useLocation();
  const textClass =
    location.pathname === "/" ? "NavTextHome" : "NavTextDefault";

  return (
    <>
      <Navbar expand="lg" className="NavigationBar">
        <Container fluid className="justify-content-start">
          <WrapNavBrand to="/">
            <span className={textClass + " NavText"}>Stuff Happens</span>{" "}
          </WrapNavBrand>
          <Nav className="ms-auto">
            {isAuthenticated ? (
              <NavDropdown
                align="end"
                title={
                  <span className={textClass + " NavText"}>
                    👤 {user.username}
                  </span>
                }
              >
                <NavDropdown.Item
                  as={RouterLink}
                  to="/profile"
                  children="Profile"
                />
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout} children="Logout" />
              </NavDropdown>
            ) : (
              <WrapNavLink to="/login">
                <span className={textClass + " NavText"}>Login</span>
              </WrapNavLink>
            )}
          </Nav>
        </Container>
      </Navbar>
    </>
  );
}

function WrapNavBrand({ className, ...other }) {
  const props = {
    ...other,
    className: className ? " navbar-brand " + className : "navbar-brand",
  };
  return <RouterNavLink {...props} />;
}

function WrapNavLink({ className, ...other }) {
  const props = {
    ...other,
    className: className ? " nav-link " + className : "nav-link",
  };
  return <RouterNavLink {...props} />;
}
