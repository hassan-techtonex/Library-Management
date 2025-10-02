"use client"; // if using Next.js App Router

import React, { useEffect } from "react";
import { Box, Button, TextField, Typography, Paper } from "@mui/material";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useLoginUserMutation } from "@/services/usersApi";
import { useRouter } from "next/navigation";
// ✅ Yup validation schema
const LoginSchema = Yup.object().shape({
  username: Yup.string().required("Username is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(
      /[!@#$%^&*(),.?":{}|<>]/,
      "Password must contain at least one special character"
    )
    .required("Password is required"),
});

const page = () => {
  const router = useRouter();
  const [loginUser, response] = useLoginUserMutation();
  console.log("response", response && response);
  useEffect(() => {
    if (response && response?.isSuccess) {
      alert(response && response?.data?.message);
      router.push("/");
    }
    if (response?.isError) {
      alert("❌ " + (response?.error?.data?.message || "Something went wrong"));
    }
  }, [response]);
  return (
    <Box
      sx={{
        height: "100vh",
        background: "linear-gradient(to right, #f2709c, #ff9472)",
      }}
      display={"flex"}
      alignItems={"center"}
      justifyContent={"center"}
    >
      <Paper
        elevation={3}
        sx={{
          maxWidth: 800,

          //   mt: 8,
          p: 4,
          borderRadius: 2,
        }}
      >
        <Typography variant="h4" gutterBottom align="center">
          Login User 📚
        </Typography>

        <Formik
          initialValues={{ username: "", password: "" }}
          validationSchema={LoginSchema}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            try {
              await loginUser(values).unwrap();
              resetForm();
            } catch (err) {
              console.error("Signup failed:", err);
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ errors, touched, isSubmitting }) => (
            <Form>
              {/* Username */}
              <Field
                as={TextField}
                name="username"
                label="Username"
                fullWidth
                margin="normal"
                error={touched.username && Boolean(errors.username)}
                helperText={touched.username && errors.username}
              />

              {/* Password */}
              <Field
                as={TextField}
                name="password"
                type="password"
                label="Password"
                fullWidth
                margin="normal"
                error={touched.password && Boolean(errors.password)}
                helperText={touched.password && errors.password}
              />

              {/* Submit Button */}
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                sx={{ mt: 2 }}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Logging in..." : "Login"}
              </Button>
            </Form>
          )}
        </Formik>
      </Paper>
    </Box>
  );
};

export default page;
