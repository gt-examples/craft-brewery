"use client";

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { T } from "gt-next";

interface FlavorRadarProps {
  profile: {
    bitter: number;
    sweet: number;
    malty: number;
    hoppy: number;
    fruity: number;
    roasty: number;
  };
}

export default function FlavorRadar({ profile }: FlavorRadarProps) {
  const data = [
    { axis: "Bitter", value: profile.bitter },
    { axis: "Sweet", value: profile.sweet },
    { axis: "Malty", value: profile.malty },
    { axis: "Hoppy", value: profile.hoppy },
    { axis: "Fruity", value: profile.fruity },
    { axis: "Roasty", value: profile.roasty },
  ];

  return (
    <div>
      <h3 className="text-amber-400 font-bold text-lg mb-4"><T>Flavor Profile</T></h3>
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="#44403c" />
          <PolarAngleAxis dataKey="axis" tick={{ fill: "#D6D3D1", fontSize: 13 }} />
          <PolarRadiusAxis domain={[0, 10]} tick={false} axisLine={false} />
          <Radar
            dataKey="value"
            stroke="#F59E0B"
            fill="#F59E0B"
            fillOpacity={0.25}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
