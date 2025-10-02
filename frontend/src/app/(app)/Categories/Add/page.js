"use client";

import React, { useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  Alert,
} from "@mui/material";
import { useAddCategoryMutation } from "@/services/categoryApi";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
// ✅ Yup validation schema
const validationSchema = Yup.object({
  name: Yup.string()
    .required("Name is required")
    .min(3, "Name must be at least 3 characters"),
});

const Page = () => {
  const router = useRouter();
  const [addCategory, response] = useAddCategoryMutation();
  useEffect(() => {
    if (response.isSuccess) {
      toast.success("Category Added successfully ✅");
      router.push(`/Categories/View`);
    }
    if (response.isError) {
      toast.error("Something Went Wrong");
    }
  }, [response]);

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Add Category
        </Typography>

        {/* ✅ Success / Error Messages */}
        {response.isError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Failed to add category. Please try again.
          </Alert>
        )}

        <Formik
          initialValues={{ name: "" }}
          validationSchema={validationSchema}
          onSubmit={(values, { resetForm }) => {
            addCategory(values).unwrap();
            resetForm();
          }}
        >
          {({ errors, touched }) => (
            <Form>
              {/* Name Field */}
              <Field
                as={TextField}
                fullWidth
                label="Category Name"
                name="name"
                variant="outlined"
                margin="normal"
                error={touched.name && Boolean(errors.name)}
                helperText={<ErrorMessage name="name" />}
              />

              {/* Submit Button */}
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                disabled={response.isLoading}
                sx={{ mt: 2 }}
              >
                {response.isLoading ? "Submitting..." : "Submit"}
              </Button>
            </Form>
          )}
        </Formik>
      </Paper>
    </Box>
  );
};

export default Page;
