import React from "react";
import Header from "./Header";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

const HeaderContainer = async () => {
  const cookieStore = await cookies(); // 👈 await here
  const token = cookieStore.get("BMSToken")?.value;

  let user = null;
  if (token) {
    console.log("Header Token", token);
    try {
      user = jwt.decode(token); // decode without verifying
      console.log("Tryuser", user);
    } catch (e) {
      console.error("Invalid token", e);
    }
  }
  return <div>{<Header user={user} />}</div>;
};

export default HeaderContainer;
