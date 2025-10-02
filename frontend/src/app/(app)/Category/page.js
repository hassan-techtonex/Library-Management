import { getData } from "@/Components/Common/dataHandling";
import { colors, Grid, Typography } from "@mui/material";
import Link from "@mui/material/Link";
import React from "react";

const page = async () => {
  const data = await getData("/category/getAllActive");
  console.log("Data", data);
  return (
    <>
      <Grid
        container
        spacing={2}
        sx={{ py: 4, maxWidth: "1400px", mx: "auto" }}
      >
        {data &&
          data?.map((value) => {
            return (
              <Grid
                item
                size={3}
                sx={{
                  background:
                    "linear-gradient(20deg, rgba(190, 209, 82, 1) 0%, rgba(99, 210, 224, 1) 50%, rgba(233, 128, 207, 1) 80%)",
                  height: "150px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: "20px",
                }}
              >
                <Link
                  href={`/Category/${value.value}`}
                  sx={{ color: "white" }}
                  underline="none"
                >
                  <Typography
                    component={"h1"}
                    sx={{ color: "white", fontWeight: "bold" }}
                    variant="h4"
                  >
                    {value.label}
                  </Typography>
                </Link>
              </Grid>
            );
          })}
      </Grid>
    </>
  );
};

export default page;
