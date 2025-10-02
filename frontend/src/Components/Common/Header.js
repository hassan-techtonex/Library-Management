"use client";
import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircle from "@mui/icons-material/AccountCircle";
import Link from "next/link";
import Button from "@mui/material/Button";
import { usePathname } from "next/navigation";

export default function Header({ user }) {
  //   console.log("Path", path);
  // check roles
  const isAdmin = user?.role === "admin" || user?.role === "superAdmin";
  const isUser = user?.role === "user";

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          {/* Left side - Logo */}

          {/* App Name */}
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            My Book App 📚
          </Typography>

          {/* Navbar links based on role */}

          {isAdmin && (
            <>
              <Button color="inherit" component={Link} href="/Books/Add">
                Add Books
              </Button>
              <Button color="inherit" component={Link} href="/Books/View">
                View Books
              </Button>
              <Button color="inherit" component={Link} href="/Categories/Add">
                Add Category
              </Button>
              <Button color="inherit" component={Link} href="/Categories/View">
                View Category
              </Button>
            </>
          )}

          {isUser && (
            <Button color="inherit" component={Link} href="/Support">
              Support
            </Button>
          )}
          <Button color="inherit" component={Link} href="/Category">
            Category
          </Button>

          {/* Right side - Account/Username */}
          {user ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <AccountCircle />
              <Typography variant="body1">{user?.username}</Typography>
            </Box>
          ) : (
            <Button color="inherit" component={Link} href="/Login">
              Login
            </Button>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
}
