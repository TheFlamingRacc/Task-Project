"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "rgba(126, 20, 255, 1)" },
  },
  typography: {
    fontFamily: "var(--font-manrope)",
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "min(0.5vw, 1vh)",
        },
      },
    },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          borderRadius: "15px 15px 0 0",
          backgroundColor: "rgba(50, 0, 100, 1)",
          "&:hover": {
            backgroundColor: "rgba(0, 0, 0, 1)",
          },
          "&.Mui-focused": {
            backgroundColor: "rgba(0, 0, 0, 1)",
          },
        },
        input: {
          color: "#ffffff",
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: "rgba(255, 255, 255, 0.7)",
          transition: "all 0.2s ease",
          "&.Mui-focused": {
            color: "rgba(255, 255, 255, 1)",
            fontSize: "1.1rem",
          },
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          fontSize: "1.1rem",
        },
      },
    },
  },
});

export default theme;
