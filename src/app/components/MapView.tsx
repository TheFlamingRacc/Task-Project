"use client";

import { useEffect, useState, useRef } from "react";
import { Box } from "@mui/material";
import L from "leaflet";
import "leaflet.markercluster";
import UserDialog from "./UserDIalog";
import ZoomControls from "./ZoomControls";
import { User } from "../page";

// кастомна іконка маркера
const customIcon = L.icon({
  iconUrl: "/location.svg",
  iconSize: [30, 42],
  iconAnchor: [15, 42],
  popupAnchor: [0, -40],
});

type MapProps = { users: User[] };

export default function Map({ users }: MapProps) {
  const mapRef = useRef<L.Map | null>(null);
  // @ts-ignore
  const markersRef = useRef<L.MarkerClusterGroup | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // створення карти один раз
  useEffect(() => {
    mapRef.current = L.map("map", { zoomControl: false }).setView([50, 30], 6);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(mapRef.current);

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  // оновлення маркерів
  useEffect(() => {
    if (!mapRef.current) return;

    // видалення попереднього кластер
    if (markersRef.current) {
      mapRef.current.removeLayer(markersRef.current);
    }
    // @ts-ignore в markerClusterGroup немає типізації
    const markers = L.markerClusterGroup({
      polygonOptions: {
        color: "rgba(126, 20, 255, 0.5)",
        weight: 2,
        opacity: 0.8,
        fillColor: "rgba(0, 0, 0)",
        fillOpacity: 0.2,
      },
    });

    users.forEach((user) => {
      const marker = L.marker([user.lat, user.lon], { icon: customIcon });

      // popup
      marker.on("mouseover", () => {
        marker
          .bindPopup(
            `<b>${user.name}</b><br>${user.interests
              .slice(0, 2)
              .join(", ")}...`,
            { closeButton: false }
          )
          .openPopup();
      });
      marker.on("mouseout", () => marker.closePopup());

      // діалог при кліку
      marker.on("click", () => setSelectedUser(user));

      markers.addLayer(marker);
    });

    markersRef.current = markers;
    mapRef.current.addLayer(markers);
  }, [users]);

  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        borderRadius: "min(3vw, 6vh)",
        border: "solid min(1vw, 2vh) rgba(49, 8, 99, 1)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Кнопки зуму */}
      <ZoomControls map={mapRef.current} />

      <div id="map" style={{ width: "100%", height: "100%" }} />

      {/* Діалог користувача */}
      <UserDialog user={selectedUser} onClose={() => setSelectedUser(null)} />
    </Box>
  );
}
