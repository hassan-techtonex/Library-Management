import { getData } from "@/Components/Common/dataHandling";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardHeader,
  Grid,
  Typography,
} from "@mui/material";
import React from "react";

const page = async ({ params }) => {
  const { Book } = params;
  console.log("id", Book);
  const data = await getData(`/book/getAllByCategoryId/${Book}`);

  return (
    <Grid container spacing={2} sx={{ py: 4, maxWidth: "1400px", mx: "auto" }}>
      <Grid size={12}>
        <Typography variant="h3">{data && data?.categoryName}</Typography>
      </Grid>
      {data &&
        data?.books?.map((value) => {
          return (
            <Grid item size={3}>
              <Card>
                <CardActionArea>
                  {/* <CardMedia
                    component="img"
                    height="140"
                    image="/static/images/cards/contemplative-reptile.jpg"
                    alt="green iguana"
                  /> */}
                  <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                      {value.name}
                    </Typography>
                    <Typography gutterBottom variant="h5" component="div">
                      Author: {value.author}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary" }}
                    >
                      Lizards are a widespread group of squamate reptiles, with
                      over 6,000 species, ranging across all continents except
                      Antarctica
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
              {/* <Link
                href={`/Category/${value._id}`}
                sx={{ color: "white" }}
                underline="none"
              >
                <Typography
                  component={"h1"}
                  sx={{ color: "white", fontWeight: "bold" }}
                  variant="h4"
                >
                  {value.name}
                </Typography>
              </Link> */}
            </Grid>
          );
        })}
    </Grid>
  );
};

export default page;
