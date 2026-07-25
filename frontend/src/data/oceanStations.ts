type OceanStation = {
  id: number;
  name: string;
  position: [number, number];
  status: "healthy" | "moderate" | "warning";
  temperature: string;
  salinity: string;
  waves: string;
  pollution: string;
  fishing: string;
};

export const oceanStations: OceanStation[] = [
  {
    id: 1,
    name: "Mumbai Coast",
    position: [19.076, 72.8777],
    status: "healthy",
    temperature: "29°C",
    salinity: "35 PSU",
    waves: "2.3 m",
    pollution: "Low",
    fishing: "High",
  },
  {
    id: 2,
    name: "Goa Coast",
    position: [15.2993, 74.124],
    status: "moderate",
    temperature: "28°C",
    salinity: "34 PSU",
    waves: "1.8 m",
    pollution: "Medium",
    fishing: "Medium",
  },
  {
    id: 3,
    name: "Chennai Coast",
    position: [13.0827, 80.2707],
    status: "warning",
    temperature: "31°C",
    salinity: "36 PSU",
    waves: "3.5 m",
    pollution: "High",
    fishing: "Low",
  },
];