"use client";

import { useEffect, useMemo, useState } from "react";
import { Box } from "@mui/material";
import SearchBar from "./components/SearchBar";
import UserMap from "./components/UserMap";
import useDebounce from "./hooks/useDebounce";

export type User = {
  id: number;
  name: string;
  lat: number;
  lon: number;
  interests: string[];
};

export default function Page() {
  const [users, setUsers] = useState<User[]>([]);
  const [filter, setFilter] = useState("");
  const [inputValue, setInputValue] = useState("");

  // затримка перед фільтрацією для оптимізації
  const debouncedValue = useDebounce(inputValue, 400);
  useEffect(() => setFilter(debouncedValue), [debouncedValue]);

  // запит на користувачів
  useEffect(() => {
    fetch("/users.json")
      .then((res) => res.json())
      .then(setUsers)
      .catch(console.error);
  }, []);

  // логіка фільтрації користувачів з оптимізацією через useMemo()
  const filteredUsers = useMemo(() => {
    if (!filter) return users;
    const filterValue = filter.toLowerCase();
    return users.filter((user) =>
      user.interests.some((interest) =>
        interest.toLowerCase().includes(filterValue)
      )
    );
  }, [filter, users]);

  return (
    <Box
      display="flex"
      flexDirection="column"
      height="100vh"
      position="relative"
      p="min(4vw, 8vh)"
    >
      <Box
        position="absolute"
        mt="2vw"
        zIndex={100}
        sx={{ left: "50%", transform: "translateX(-50%)" }}
      >
        <SearchBar value={inputValue} onChange={setInputValue} />
      </Box>
      <Box flex={1} zIndex={1}>
        <UserMap users={filteredUsers} />
      </Box>
    </Box>
  );
}
