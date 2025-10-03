"use client";
import {
  useGetAllCategoryMutation,
  useDeActivateCategoryMutation,
  useActivateCategoryMutation,
} from "@/services/categoryApi";
import { Stack, Box } from "@mui/system";
import React, { useEffect, useMemo } from "react";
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
import styled from "@emotion/styled";
import Link from "next/link";
import { toast } from "react-toastify";
const page = () => {
  const [getAllCategory, response] = useGetAllCategoryMutation();
  const [deleteCategory, dactiveResponse] = useDeActivateCategoryMutation();
  const [activeCategory, activeResponse] = useActivateCategoryMutation();
  const StyledTableHead = styled(TableHead)`
    background-color: #1976d2;
  `;
  const columns = useMemo(
    () => [
      { id: "name", label: "Name" },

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
        id: "_id",
        label: "Action",
        render: (row) => (
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <Button
              size="small"
              variant="contained"
              color="primary"
              component={Link}
              href={`/Categories/Update/${row._id}`}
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
                {dactiveResponse?.isLoading ? "Loading..." : "Delete"}
              </Button>
            ) : (
              <Button
                size="small"
                variant="outlined"
                color="error"
                onClick={() => handleActivate(row._id)}
              >
                {activeResponse?.isLoading ? "Loading..." : "Activate"}
              </Button>
            )}
          </div>
        ),
      },
    ],
    []
  );

  const [page, setPage] = React.useState(1);
  const pageSize = 4;
  const handleChange = (event, value) => {
    setPage(value);
  };
  const handleDelete = async (id) => {
    await deleteCategory(id);
  };
  const handleActivate = async (id) => {
    await activeCategory(id);
  };
  const totalRecords = (response && response?.data?.totalRecords) || 0;
  const totalPages = Math.ceil(totalRecords / pageSize);
  useEffect(() => {
    const obj = {
      currentPage: page,
      pageSize: pageSize,
    };
    getAllCategory(obj);
  }, [page]);
  useEffect(() => {
    if (dactiveResponse?.isSuccess) {
      toast.success("Category DeActivate SuccessFully");
      getAllCategory({ page, pageSize });
    }
  }, [dactiveResponse]);
  useEffect(() => {
    if (activeResponse?.isSuccess) {
      toast.success("Category Activate Successfully");
      getAllCategory({ page, pageSize });
    }
  }, [activeResponse]);
  return (
    <Box maxWidth={"lg"} mx={"auto"} mt={"20px"}>
      <Box
        sx={{ width: "100%", p: 2 }}
        display={"flex"}
        justifyContent={"space-between"}
      >
        <Typography fullWidth variant="h4">
          View Categories
        </Typography>
        <Button size="small" variant="contained" color="primary">
          Add Category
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
              response?.data?.categories?.map((user) => (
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
  );
};

export default page;
