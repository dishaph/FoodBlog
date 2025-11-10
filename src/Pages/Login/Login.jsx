import React, { useContext } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import './Login.scss';
import { useDispatch } from "react-redux";
import { login } from "../../Redux/Slices/AuthSlice";

const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Required"),
  password: Yup.string().required("Required"),
});

const Login = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogin = (values, { setSubmitting, setErrors }) => {
        const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    
        const foundUser = storedUsers.find(
          (user) =>
            user.email === values.email && user.password === values.password
        );
    
        if (!foundUser) {
          setErrors({ email: "Invalid email or password" });
          setSubmitting(false);
          return;
        }
    
        dispatch(login(foundUser));
        navigate("/");
      };

  return (
    <div className="login-container">
      <h2>Login</h2>

      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={LoginSchema}
        onSubmit={handleLogin}
      >
        <Form className="login-form">
          <label>Email</label>
          <Field name="email" />
          <ErrorMessage component="p" className="error" name="email" />

          <label>Password</label>
          <Field type="password" name="password" />
          <ErrorMessage component="p" className="error" name="password" />

          <button type="submit">Login</button>
          <Link to="/signup">Create new account</Link>
        </Form>
      </Formik>
    </div>
  );
};

export default Login;
