import { Box, CircularProgress } from "@mui/material";

const Loader = () => {
  return (
    <Box
      sx={{
        backgroundColor: "rgba(0,0,0,0.6)",
        top: 0,
        bottom: 0,
        zIndex: 1300,
      }}
      position="fixed"
      height={"100vh"}
      width={"100%"}
    >
      <CircularProgress
        sx={{
          position: "absolute",
          transform: "translate(-50%,-50%)",
          top: "50%",
          left: "50%",
        }}
        size="3rem"
      />
    </Box>
  );
};

export default Loader;
