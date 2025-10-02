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
import {
  useGetBookByIdQuery,
  useGetCategoryQuery,
  useUpdateBookMutation,
} from "@/services/usersApi";
import { useParams, useRouter } from "next/navigation";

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
  const { id } = useParams();
  const router = useRouter();

  // Fetch categories
  const {
    data: categoryData,
    isLoading: categoryLoading,
    isFetching: categoryFetching,
  } = useGetCategoryQuery();

  // Fetch book details
  const {
    data: bookData,
    isLoading,
    isFetching,
    // error,
    refetch,
  } = useGetBookByIdQuery(id);

  const [editBook, response] = useUpdateBookMutation();
  useEffect(() => {
    refetch();
  }, [refetch]);
  useEffect(() => {
    if (response?.isSuccess) {
      alert(response?.data?.message);
      router.push("/Books/View");
    }
  }, [response?.isSuccess]);

  useEffect(() => {
    if (response?.isError) {
      alert(response.error?.data?.message || "Update failed");
    }
  }, [response?.isError]);
  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
      <Card sx={{ maxWidth: 800, width: "100%", boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Edit Book
          </Typography>

          {(isLoading || isFetching) && <CircularProgress />}

          {bookData && (
            <Formik
              enableReinitialize
              initialValues={{
                name: bookData?.name || "",
                author: bookData?.author || "",
                category: bookData?.category || "",
                publishedYear: bookData?.publishedYear || "",
              }}
              validationSchema={BookSchema}
              onSubmit={async (values, { setSubmitting }) => {
                await editBook({ id, body: values });
                setSubmitting(false);
              }}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                handleSubmit,
                isSubmitting,
              }) => (
                <form onSubmit={handleSubmit} noValidate>
                  <Box>
                    {/* Book Name */}
                    <Grid marginBottom="12px" item xs={12}>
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
                    <Grid item marginBottom="12px" xs={12}>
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
                    <Grid marginBottom="12px" item xs={12}>
                      {categoryLoading || categoryFetching ? (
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
                          {(categoryData?.categories || categoryData || []).map(
                            (cat) => (
                              <MenuItem key={cat.value} value={cat.value}>
                                {cat.label}
                              </MenuItem>
                            )
                          )}
                        </TextField>
                      )}
                    </Grid>

                    {/* Publish Year */}
                    <Grid marginBottom="12px" item xs={12}>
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
                        helperText={
                          touched.publishedYear && errors.publishedYear
                        }
                      />
                    </Grid>

                    {/* Submit */}
                    <Grid item xs={12}>
                      <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        disabled={
                          isSubmitting || (response && response?.isLoading)
                        }
                      >
                        {response?.isLoading ? (
                          <CircularProgress size={24} />
                        ) : (
                          "Save Book"
                        )}
                      </Button>
                    </Grid>
                  </Box>
                </form>
              )}
            </Formik>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default Page;
