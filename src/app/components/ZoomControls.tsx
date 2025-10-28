"use client";

import { Button, Box } from "@mui/material";
import { ZoomIn, ZoomOut } from "@mui/icons-material";

export default function ZoomControls({ map }: { map: L.Map | null }) {
  if (!map) return null;
  return (
    <Box
      sx={{
        position: "absolute",
        bottom: 16,
        right: 16,
        display: "flex",
        flexDirection: "column",
        gap: 1,
        zIndex: 1000,
      }}
    >
      <Button
        variant="contained"
        onClick={() => map.zoomIn()}
        sx={{
          minWidth: 40,
          minHeight: 40,
          aspectRatio: 1,
          borderRadius: "50% 50% 0 0",
        }}
      >
        <ZoomIn />
      </Button>
      <Button
        variant="contained"
        onClick={() => map.zoomOut()}
        sx={{
          minWidth: 40,
          minHeight: 40,
          aspectRatio: 1,
          borderRadius: "0 0 50% 50%",
        }}
      >
        <ZoomOut />
      </Button>
    </Box>
  );
}
