import React, { useState } from "react";
import "./AddDish.scss";
import { useDispatch, useSelector } from "react-redux";
import { addDish } from "../../Redux/Slices/DishSlice";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const AddDish = () => {
  const [preview, setPreview] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const Categories = ["Indian", "Chinese", "Italian", "Mexican", "Dessert"];

  // ✅ Validation Schema using Yup
  const validationSchema = Yup.object({
    title: Yup.string().required("Title is required"),
    summary: Yup.string()
      .required("Summary is required")
      .max(178, "Summary cannot exceed 178 characters"),
    recipe: Yup.string().required("Recipe is required"),
    categories: Yup.array()
      .min(1, "Select at least one category")
      .required("Category selection is required"),
    image: Yup.mixed().required("Please upload an image"),
  });

  const handleImageChange = (e, setFieldValue) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFieldValue("image", reader.result);
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="add-dish-container">
      <h2>Add New Dish</h2>
      <Formik
        initialValues={{
          title: "",
          summary: "",
          recipe: "",
          categories: [],
          image: null,
        }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          if (!user) {
            alert("Please log in first!");
            return;
          }

          const newDish = {
            id: crypto.randomUUID(),
            ...values,
            dateAdded: new Date().toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            }),
            addedBy: user.id,
            adderUser: user.firstName,
          };

          dispatch(addDish(newDish));
          console.log(newDish);
          navigate("/");
          resetForm();
          setPreview(null);
        }}
      >
        {({ values, setFieldValue }) => (
          <Form className="add-dish-form">
            {/* Title */}
            <div className="form-group">
              <label>Title:</label>
              <Field type="text" name="title" />
              <ErrorMessage
                name="title"
                component="div"
                className="error-message"
              />
            </div>

            {/* Summary */}
            <div className="form-group">
              <label>Summary:</label>
              <Field as="textarea" name="summary" />
              <div className="char-count">
                {values.summary.length}/178 characters
              </div>
              <ErrorMessage
                name="summary"
                component="div"
                className="error-message"
              />
            </div>

            {/* Recipe */}
            <div className="form-group">
              <label>Recipe:</label>
              <Field as="textarea" name="recipe" />
              <ErrorMessage
                name="recipe"
                component="div"
                className="error-message"
              />
            </div>

            {/* Categories */}
            <div className="form-group">
              <label>Select Categories:</label>
              <div className="categories-grid">
                {Categories.map((category) => (
                  <label key={category} className="checkbox-label">
                    <input
                      type="checkbox"
                      name="categories"
                      value={category}
                      checked={values.categories.includes(category)}
                      onChange={() => {
                        if (values.categories.includes(category)) {
                          setFieldValue(
                            "categories",
                            values.categories.filter((c) => c !== category)
                          );
                        } else {
                          setFieldValue("categories", [
                            ...values.categories,
                            category,
                          ]);
                        }
                      }}
                    />
                    {category}
                  </label>
                ))}
              </div>
              <ErrorMessage
                name="categories"
                component="div"
                className="error-message"
              />
            </div>

            {/* Image Upload */}
            <div className="form-group image-upload">
              <label>Dish Image:</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageChange(e, setFieldValue)}
              />
              <ErrorMessage
                name="image"
                component="div"
                className="error-message"
              />
            </div>

            {/* Preview */}
            {preview && (
              <div className="image-preview">
                <img src={preview} alt="Preview" />
              </div>
            )}

            <button type="submit" className="btn">
              Add Dish
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default AddDish;
