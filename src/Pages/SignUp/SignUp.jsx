import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { registerUser } from "../../Redux/Slices/UsersSlice";
import { login } from "../../Redux/Slices/AuthSlice";
import "./SignUp.scss";

const SignUp = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const Categories = ["Indian", "Chinese", "Italian", "Mexican", "Dessert"];

    const validationSchema = Yup.object({
        firstName: Yup.string()
            .min(2, "Too Short!")
            .max(50, "Too Long!")
            .required("Required"),
        lastName: Yup.string()
            .min(2, "Too Short!")
            .max(50, "Too Long!")
            .required("Required"),
        email: Yup.string().email("Invalid email").required("Required"),
        password: Yup.string()
            .min(8, "Must be at least 8 characters")
            .matches(/[a-zA-Z]/, "Password must contain at least one letter")
            .matches(/[0-9]/, "Password must contain at least one number")
            .required("Required"),
        preferredCategories: Yup.array()
            .min(1, "Select at least 1 preference")
            .required("Required"),
    });

    const initialValues = {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        preferredCategories: [],
    };

    const handleSubmit = (values) => {
        const newUser = {
            id: Date.now().toString(),
            ...values,
            role: "user",
            favourites: [],
        };

        dispatch(registerUser(newUser));   // add to redux + localStorage
        dispatch(login(newUser));         // login & set activeUser in sessionStorage

        navigate("/");
    };

    return (
        <div className="signup-container">
            <h2>Create Account</h2>

            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                <Form className="signup-form">
                    <label>First Name</label>
                    <Field name="firstName" />
                    <ErrorMessage component="p" className="error" name="firstName" />

                    <label>Last Name</label>
                    <Field name="lastName" />
                    <ErrorMessage component="p" className="error" name="lastName" />

                    <label>Email</label>
                    <Field name="email" />
                    <ErrorMessage component="p" className="error" name="email" />

                    <label>Password</label>
                    <Field type="password" name="password" />
                    <ErrorMessage component="p" className="error" name="password" />

                    <label>Select Your Food Preferences</label>
                    <div className="preference-group">
                        {Categories.map((category) => (
                            <label key={category} className="checkbox-label">
                                <Field type="checkbox" name="preferredCategories" value={category} />
                                {category}
                            </label>
                        ))}
                    </div>
                    <ErrorMessage
                        component="p"
                        className="error"
                        name="preferredCategories"
                    />

                    <button type="submit">Sign Up</button>
                    <Link to="/login">Already have an account?</Link>
                </Form>
            </Formik>
        </div>
    );
};

export default SignUp;
