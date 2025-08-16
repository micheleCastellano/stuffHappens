import { Formik, Form, Field, ErrorMessage } from "formik";
import {
  Container,
  Alert,
  Button,
  Spinner,
  FloatingLabel,
} from "react-bootstrap";
import { useState } from "react";
import { useNavigate } from "react-router";
import * as yup from "yup";

import { useAuth } from "../../contexts/AuthContext";

import "./LoginPage.css";

export default function LoginPage() {
  const { login } = useAuth();
  const nagivate = useNavigate();
  const [message, setMessage] = useState(null);

  const onSubmit = async ({ username, password }) => {
    setMessage(null);
    try {
      await login(username, password);
      nagivate("/");
    } catch (err) {
      console.error("Login failed:", err);
      setMessage("Invalid Credentials");
    }
  };

  return <LoginForm {...{ onSubmit, message }} />;
}

function LoginForm({ onSubmit, message }) {
  const formikParams = createFormikParams(onSubmit);

  return (
    <Container className="pt-5">
      <Formik {...formikParams}>
        {({ isSubmitting }) => (
          <Form noValidate className="loginForm">
            {message && <Alert variant="danger" children={message}></Alert>}

            <__FormControl name="username" type="text">
              Username
            </__FormControl>

            <__FormControl name="password" type="password">
              Pasword
            </__FormControl>

            <Button type="submit" className="loginBtn" disabled={isSubmitting}>
              {isSubmitting ? <Spinner /> : "Submit"}
            </Button>
          </Form>
        )}
      </Formik>
    </Container>
  );
}

function __FormControl({ name, type, children }) {
  return (
    <div className="mb-3">
      <FloatingLabel controlId={name} label={children}>
        <Field
          autoComplete={name}
          name={name}
          placeholder="placeholder"
          type={type || "text"}
          className="form-control"
        />
      </FloatingLabel>
      <span className="text-danger">
        <ErrorMessage name={name} />
      </span>
    </div>
  );
}

function createFormikParams(onSubmit) {
  return {
    onSubmit,
    initialValues: { username: "", password: "" },
    validationSchema: yup.object().shape({
      username: yup
        .string()
        .min(3, "Username too short")
        .max(20, "Username too long")
        .matches(
          /^[a-zA-Z0-9_]+$/,
          "Username can only contain letters, numbers, and underscores"
        )
        .required("Username is required"),
      password: yup
        .string()
        .min(6, "Password too short")
        .max(100, "Password too long")
        .required("Password is required"),
    }),
  };
}
