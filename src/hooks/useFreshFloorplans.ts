import { useCallback, useEffect, useState } from "react";
import { fetchConfig, floorplanUrlsExpired } from "../config/config";

// The config is loaded once per page load, but its floorplan URLs expire after
// a few minutes. Opening a schedule page later (or switching days, or an image
// that only starts loading when scrolled to) would use a dead link, so the
// config is loaded again when its URLs have expired. Returns the check, to
// call when an image fails to load.
export function useFreshFloorplans(): () => void {
  const [, setLoads] = useState(0);

  const refreshIfExpired = useCallback(() => {
    if (!floorplanUrlsExpired()) return;
    fetchConfig().then((ok) => {
      if (ok) setLoads((n) => n + 1);
    });
  }, []);

  useEffect(refreshIfExpired, [refreshIfExpired]);

  return refreshIfExpired;
}
