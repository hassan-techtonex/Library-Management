"use client";
import React, { useEffect } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Card,
  CardContent,
  Grid,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import { Formik } from "formik";
import * as Yup from "yup";
import { useGetCategoryQuery, useAddBookMutation } from "@/services/usersApi";
import { useRouter } from "next/navigation";

// ✅ Validation Schema
const BookSchema = Yup.object().shape({
  name: Yup.string().required("Book name is required"),
  author: Yup.string().required("Author is required"),
  category: Yup.string().required("Category is required"),
  publishedYear: Yup.number()
    .typeError("Publish year must be a number")
    .min(1500, "Year must be after 1500")
    .max(new Date().getFullYear(), "Year cannot be in the future")
    .required("Publish year is required"),
});

const Page = () => {
  const router = useRouter();
  const { data, isLoading, isFetching, error, refetch } = useGetCategoryQuery();
  const [addBook, response] = useAddBookMutation();
  console.log("response", response && response);
  const handleSubmit = async (values, { resetForm }) => {
    console.log("Book Data Submitted:", values);
    await addBook(values);
    resetForm();
  };

  useEffect(() => {
    refetch();
  }, [refetch]);
  useEffect(() => {
    if (response && response?.isSuccess) {
      alert(response && response?.data?.message);
      router.push("/");
    }
    if (response && response?.isError) {
      alert("Something Went Wrong");
    }
  }, [response && response]);
  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
      <Card sx={{ maxWidth: 700, width: "100%", boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Add Book
          </Typography>

          <Formik
            initialValues={{
              name: "",
              author: "",
              category: "",
              publishedYear: "",
            }}
            validationSchema={BookSchema}
            onSubmit={handleSubmit}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
            }) => (
              <form onSubmit={handleSubmit} noValidate>
                <Box container spacing={2}>
                  {/* Book Name */}
                  <Grid marginBottom={"12px"} item xs={12}>
                    <TextField
                      fullWidth
                      label="Book Name"
                      name="name"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.name && Boolean(errors.name)}
                      helperText={touched.name && errors.name}
                    />
                  </Grid>

                  {/* Author */}
                  <Grid item marginBottom={"12px"} xs={12}>
                    <TextField
                      fullWidth
                      label="Author"
                      name="author"
                      value={values.author}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.author && Boolean(errors.author)}
                      helperText={touched.author && errors.author}
                    />
                  </Grid>

                  {/* Category Dropdown */}
                  <Grid marginBottom={"12px"} item xs={12}>
                    {isLoading || isFetching ? (
                      <CircularProgress />
                    ) : (
                      <TextField
                        select
                        fullWidth
                        label="Category"
                        name="category"
                        value={values.category}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.category && Boolean(errors.category)}
                        helperText={touched.category && errors.category}
                      >
                        {data?.map((cat) => (
                          <MenuItem key={cat.value} value={cat.value}>
                            {cat.label}
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  </Grid>

                  {/* Publish Year */}
                  <Grid marginBottom={"12px"} item xs={12}>
                    <TextField
                      fullWidth
                      type="number"
                      label="Publish Year"
                      name="publishedYear"
                      value={values.publishedYear}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={
                        touched.publishedYear && Boolean(errors.publishedYear)
                      }
                      helperText={touched.publishedYear && errors.publishedYear}
                    />
                  </Grid>

                  {/* Submit */}
                  <Grid item xs={12}>
                    {response && response?.isLoading ? (
                      <CircularProgress />
                    ) : (
                      <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                      >
                        Save Book
                      </Button>
                    )}
                  </Grid>
                </Box>
              </form>
            )}
          </Formik>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Page;
