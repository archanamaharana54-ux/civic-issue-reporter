import { useState } from "react";

// Browser se current location leta hai
export default function useCurrentLocation() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const request = (onSuccess) => {
    if (!navigator.geolocation) {
      setError("Your browser does not support location.");
      return;
    }
    setLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLoading(false);
        onSuccess({
          latitude: pos.coords.latitude.toFixed(6),
          longitude: pos.coords.longitude.toFixed(6),
          accuracy: Math.round(pos.coords.accuracy),
        });
      },
      (err) => {
        setLoading(false);
        setError(
          err.code === err.PERMISSION_DENIED
            ? "Location permission denied. Allow it in the browser, or type the coordinates."
            : "Could not get your location. Try again or type the coordinates."
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  return { error, loading, request };
}