import { z } from "zod";
import { revalidatePath } from "next/cache";
import { TextField, Button, Box, Typography } from "@mui/material";

// Zod schema
const schema = z.object({
  name: z.string().min(2, "Category name must be at least 2 characters"),
});

export async function addCategory(formData) {
  "use server";
  const values = {
    name: formData.get("name")?.toString() ?? "",
  };
  console.log("FormData", values);

  const parsed = schema?.safeParse(values);
  //   console.log("Parse", parsed);
  if (!parsed.success) {
    console.error(parsed.error.flatten().fieldErrors);
    return;
  }
  try {
    const response = await fetch("http://localhost:5000/api/category/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });
    console.log("responseTry", response);
  } catch (error) {
    console.log("Catch Error", error);
  }

  revalidatePath("/"); // optional refresh
}

export default function Page() {
  return (
    <Box
      component="main"
      sx={{
        maxWidth: 400,
        mx: "auto",
        mt: 6,
        p: 3,
        border: "1px solid #ddd",
        borderRadius: 2,
        boxShadow: 2,
      }}
    >
      <Typography variant="h5" component="h1" gutterBottom>
        Add Category
      </Typography>

      {/* ✅ bind form to server action */}
      <form action={addCategory}>
        <TextField
          label="Category Name"
          name="name"
          fullWidth
          margin="normal"
          required
        />

        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
          Add
        </Button>
      </form>
    </Box>
  );
}
