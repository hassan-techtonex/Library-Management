"use client";
import React, { useEffect } from "react";
import { Box, Button, TextField, Typography, Paper } from "@mui/material";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useSignUpUserMutation } from "@/services/usersApi"; // ✅ adjust path
import { useRouter } from "next/navigation";

// ✅ Yup validation schema
const SignupSchema = Yup.object().shape({
  firstname: Yup.string().required("First name is required"),
  lastname: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  username: Yup.string()
    .min(4, "Username must be at least 4 characters")
    .required("Username is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(
      /[!@#$%^&*(),.?\":{}|<>]/,
      "Password must contain at least one special character"
    )
    .required("Password is required"),
});

const page = () => {
  const router = useRouter();
  const [signUpUser, response] = useSignUpUserMutation();
  useEffect(() => {
    if (response?.isSuccess) {
      alert("✅ Signup successful! Redirecting to login...");
      router.push("/login");
    }
    if (response?.isError) {
      alert(
        "❌ " +
          (response?.error?.data?.details?.errorResponse?.errmsg ||
            "Something went wrong")
      );
    }
  }, [response, router]);
  console.log("response:", response);
  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      height="100vh"
      sx={{ background: "linear-gradient(to right, #f2709c, #ff9472)" }}
    >
      <Paper
        elevation={3}
        sx={{
          maxWidth: 800,
          mx: "auto",
          mt: 6,
          p: 4,
          borderRadius: 2,
        }}
      >
        <Typography variant="h4" gutterBottom align="center">
          Sign Up 📚
        </Typography>

        <Formik
          initialValues={{
            firstname: "",
            lastname: "",
            email: "",
            username: "",
            password: "",
          }}
          validationSchema={SignupSchema}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            try {
              await signUpUser(values).unwrap();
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
              {/* First Name */}
              <Field
                as={TextField}
                name="firstname"
                label="First Name"
                fullWidth
                margin="normal"
                error={touched.firstname && Boolean(errors.firstname)}
                helperText={touched.firstname && errors.firstname}
              />

              {/* Last Name */}
              <Field
                as={TextField}
                name="lastname"
                label="Last Name"
                fullWidth
                margin="normal"
                error={touched.lastname && Boolean(errors.lastname)}
                helperText={touched.lastname && errors.lastname}
              />

              {/* Email */}
              <Field
                as={TextField}
                name="email"
                label="Email"
                type="email"
                fullWidth
                margin="normal"
                error={touched.email && Boolean(errors.email)}
                helperText={touched.email && errors.email}
              />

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

              {/* API Error */}
              {/* {isError && (
                <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                  {error?.data?.message || "Signup failed. Try again."}
                </Typography>
              )} */}

              {/* Success Message */}
              {/* {response && response?.isSuccess && (
                <Typography color="success.main" variant="body2" sx={{ mt: 1 }}>
                  ✅ Signup successful!
                </Typography>
              )} */}

              {/* Submit Button */}
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                sx={{ mt: 2 }}
                disabled={isSubmitting || (response && response?.isLoading)}
              >
                {isSubmitting || (response && response?.isLoading)
                  ? "Loading..."
                  : "Sign Up"}
              </Button>
            </Form>
          )}
        </Formik>
      </Paper>
    </Box>
  );
};

export default page;
