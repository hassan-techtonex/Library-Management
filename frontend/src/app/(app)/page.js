import Image from "next/image";
import styles from "../page.module.css";
import { getData } from "@/Components/Common/dataHandling";
import { Grid } from "@mui/system";
import {
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  // Link,
  Typography,
} from "@mui/material";
import Link from "next/link";
export default async function Home() {
  const data = await getData(`/book/getAllActive`);
  console.log("data", data);
  return (
    <Grid container spacing={2} sx={{ py: 4, maxWidth: "1400px", mx: "auto" }}>
      {data &&
        data?.map((value) => {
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
                <CardActions>
                  <Link href={`/Book/${value._id}`} passHref>
                    <Button size="small" color="primary">
                      View Details
                    </Button>
                  </Link>
                </CardActions>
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
}
