import {
  Dialog,
  DialogTitle,
  DialogContent,
  Chip,
  Typography,
  Box,
  Button,
  IconButton,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import CloseIcon from "@mui/icons-material/Close";
import { User } from "../page";

type UserDialogProps = {
  user: User | null;
  onClose: () => void;
};

export default function UserDialog({ user, onClose }: UserDialogProps) {
  if (!user) return null;

  return (
    <Dialog open={!!user} onClose={onClose} maxWidth="xs" fullWidth>
      <Box
        sx={{ position: "relative", width: "100%", height: "min(10vw, 20vh)" }}
      >
        <Box
          sx={{ width: "100%", backgroundColor: "primary.main", height: "50%" }}
        />
        <AccountCircleIcon
          sx={{
            fontSize: "min(7vw, 14vh)",
            transform: "translate(15%, -50%)",
            backgroundColor: "white",
            borderRadius: "50%",
          }}
        />
        <IconButton
          aria-label="close"
          onClick={onClose}
          size="medium"
          sx={{ position: "absolute", top: "15px", right: "15px" }}
        >
          <CloseIcon />
        </IconButton>
      </Box>
      <DialogTitle>{user.name}</DialogTitle>
      <DialogContent>
        <Typography sx={{ mb: 1 }}>Інтереси</Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
          {user.interests.map((interest, i) => (
            <Chip key={i} label={interest} color="primary" variant="outlined" />
          ))}
        </Box>
        <Box display="flex" gap={1}>
          <Button variant="contained" fullWidth startIcon={<SendIcon />}>
            Написати
          </Button>
          <Button variant="outlined" fullWidth startIcon={<PersonAddIcon />}>
            Додати
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
