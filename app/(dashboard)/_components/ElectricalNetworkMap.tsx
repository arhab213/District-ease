"use client";

import { useEffect, useRef } from "react";
import {
  Map as MapLibreMap,
  Marker,
  NavigationControl,
  Popup,
  setWorkerUrl,
} from "maplibre-gl";

import "maplibre-gl/dist/maplibre-gl.css";

setWorkerUrl(
  new URL(
    "maplibre-gl/dist/maplibre-gl-worker.mjs",
    import.meta.url
  ).toString()
);

const defaultPosts = [
    {
      id: "1",
      code: "POSTE-001",
      latitude: 36.6812,
      longitude: 2.9058,
    },
    {
      id: "2",
      code: "POSTE-002",
      latitude: 36.6789,
      longitude: 2.9092,
    },
    {
      id: "3",
      code: "POSTE-003",
      latitude: 36.683,
      longitude: 2.911,
    },
    {
      id: "4",
      code: "POSTE-004",
      latitude: 36.6851,
      longitude: 2.904,
    },
    {
      id: "5",
      code: "POSTE-005",
      latitude: 36.6795,
      longitude: 2.9015,
    },
  ];

export default function ElectricalMap() {
  const mapContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    const map = new MapLibreMap({
      container: mapContainer.current,
      style:
        "https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json",
        center: [2.9064, 36.6808],
        zoom: 13,
    });

    map.addControl(
      new NavigationControl(),
      "top-right"
    );

    const markers = defaultPosts.map((post) => {
      const popup = new Popup({
        offset: 25,
      }).setHTML(`
        <div style="padding: 4px">
          <strong>${post.code}</strong>
          <p style="margin: 4px 0 0">
            Electrical post
          </p>
        </div>
      `);

      return new Marker({ color: "#2563eb" })
        .setLngLat([post.longitude, post.latitude])
        .setPopup(popup)
        .addTo(map);
    });

    return () => {
      markers.forEach((marker) => marker.remove());
      map.remove();
    };
  }, []);

  return (
    <div
      ref={mapContainer}
      className="h-[500px] w-[calc(100%-2rem)] mx-auto overflow-hidden rounded-xl"
    />
  );
}
