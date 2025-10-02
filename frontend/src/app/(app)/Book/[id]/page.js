import { getData } from "@/Components/Common/dataHandling";
import React from "react";
import { Card, CardContent, Typography, Box, Divider } from "@mui/material";

const Page = async ({ params }) => {
  const { id } = params;
  const data = await getData(`/book/getById/${id}`);

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
      <Card sx={{ maxWidth: 600, width: "100%", p: 2, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            Book Details
          </Typography>
          <Divider sx={{ mb: 2 }} />

          <Typography variant="body1" gutterBottom>
            <strong>ID:</strong> {id}
          </Typography>
          <Typography variant="body1" gutterBottom>
            <strong>Name:</strong> {data?.name}
          </Typography>
          <Typography variant="body1" gutterBottom>
            <strong>Author:</strong> {data?.author}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {data?.description || "No description available."}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Page;
