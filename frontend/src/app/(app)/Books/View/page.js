"use client";
import {
  useGetBooksMutation,
  useActivateBookMutation,
  useDeActivateBookMutation,
} from "@/services/usersApi";
import styled from "@emotion/styled";
import {
  Button,
  Chip,
  Pagination,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { Box, Stack } from "@mui/system";
import Link from "next/link";
import React, { useEffect, useMemo } from "react";
import { toast } from "react-toastify";

const Page = () => {
  const StyledTableHead = styled(TableHead)`
    background-color: #1976d2;
  `;
  const [getBooks, response] = useGetBooksMutation();
  const [activateBook, activateResponse] = useActivateBookMutation();
  const [deActivateBook, deActivateResponse] = useDeActivateBookMutation();

  const handleDelete = async (id) => {
    await deActivateBook(id);
  };
  const handleActivate = async (id) => {
    await activateBook(id);
  };
  const columns = useMemo(
    () => [
      { id: "name", label: "Name" },
      { id: "author", label: "Author" },
      { id: "publishedYear", label: "Published" },
      {
        id: "validFlag",
        label: "Status",
        render: (row) =>
          row.validFlag ? (
            <Chip color={"success"} label="Active" />
          ) : (
            <Chip color={"error"} label={"Inactive"} />
          ),
      },
      {
        id: "category",
        label: "Category",
        render: (row) => (
          <span style={{ fontWeight: "bold", color: "teal" }}>
            {row?.category?.name || "N/A"}
          </span>
        ),
      },
      {
        id: "_id",
        label: "Action",
        render: (row) => (
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <Button
              size="small"
              variant="contained"
              color="primary"
              component={Link}
              href={`/Books/Update/${row._id}`}
            >
              Edit
            </Button>
            {row.validFlag ? (
              <Button
                size="small"
                variant="outlined"
                color="error"
                onClick={() => handleDelete(row._id)}
              >
                Delete
              </Button>
            ) : (
              <Button
                size="small"
                variant="outlined"
                color="error"
                onClick={() => handleActivate(row._id)}
              >
                Activate
              </Button>
            )}
          </div>
        ),
      },
    ],
    []
  );

  const [page, setPage] = React.useState(1);
  const pageSize = 4; // keep consistent with backend request
  console.log(response && response);
  const handleChange = (event, value) => {
    setPage(value);
  };

  useEffect(() => {
    const obj = {
      currentPage: page,
      pageSize: pageSize,
    };
    getBooks(obj);
  }, [page, pageSize, getBooks]);
  useEffect(() => {
    if (deActivateResponse?.isSuccess) {
      toast.success("Book deactivated successfully ✅");
      getBooks({ currentPage: page, pageSize });
    }
  }, [deActivateResponse?.isSuccess]);

  useEffect(() => {
    if (activateResponse?.isSuccess) {
      toast.success("Book activated successfully ✅");
      getBooks({ currentPage: page, pageSize });
    }
  }, [activateResponse?.isSuccess]);
  // ✅ Safely calculate total pages from API response
  const totalRecords = (response && response?.data?.totalRecords) || 0;
  const totalPages = Math.ceil(totalRecords / pageSize);

  return (
    <div>
      <Box maxWidth={"lg"} mx={"auto"} mt={"20px"}>
        <Box
          sx={{ width: "100%", p: 2 }}
          display={"flex"}
          justifyContent={"space-between"}
        >
          <Typography fullWidth variant="h4">
            View Books
          </Typography>
          <Button size="small" variant="contained" color="primary">
            Add Book
          </Button>
        </Box>

        <Paper>
          <Table>
            <StyledTableHead>
              <TableRow>
                {columns.map((col) => (
                  <TableCell
                    sx={{ color: "white", fontWeight: "bold" }}
                    key={col.id}
                  >
                    {col.label}
                  </TableCell>
                ))}
              </TableRow>
            </StyledTableHead>
            <TableBody>
              {response &&
                response?.data?.books?.map((user) => (
                  <TableRow key={user._id}>
                    {columns.map((col) => {
                      return (
                        <TableCell key={col.id}>
                          {" "}
                          {col.render ? col.render(user) : user[col.id]}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </Paper>
        <Stack spacing={2} sx={{ marginTop: "30px" }}>
          <Pagination
            count={totalPages} // ✅ dynamic count
            page={page}
            onChange={handleChange}
            color="primary"
          />
        </Stack>
      </Box>
    </div>
  );
};

export default Page;
