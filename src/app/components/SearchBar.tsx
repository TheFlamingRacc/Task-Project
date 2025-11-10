import { TextField, InputAdornment, Autocomplete } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

type SearchBarProps = {
  value: string;
  onChange: (val: string) => void;
  options: string[];
};

export default function SearchBar({
  value,
  onChange,
  options,
}: SearchBarProps) {
  return (
    <Autocomplete
      freeSolo
      fullWidth
      options={options}
      value={value}
      onInputChange={(_, newValue) => onChange(newValue)}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Введіть інтерес..."
          variant="filled"
          sx={{ bgcolor: "rgba(0,0,0,0.8)", borderRadius: 2 }}
        />
      )}
    />
  );
}
