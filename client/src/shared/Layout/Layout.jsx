import { Stack, Spinner } from "react-bootstrap";
import { Outlet, useLocation } from "react-router";

import NavigationBar from "../NavigationBar/NavigationBar";
import Footer from "../Footer/Footer";
import { useAuth } from "../../contexts/AuthContext";

import "./Layout.css";

export default function Layout() {
  const { loading } = useAuth();
  const location = useLocation();

  const backgroundClass =
    location.pathname === "/" ? "backgroundHome" : "backgroundDefault";

  return (
    <>
      <Stack className={"min-vh-100 p-0 " + backgroundClass}>
        <NavigationBar />
        <main>
          {location.pathname != "/login" && loading ? <Spinner className="d-block m-auto mt-5" /> : <Outlet />}
        </main>
        <Footer />
      </Stack>
    </>
  );
}
