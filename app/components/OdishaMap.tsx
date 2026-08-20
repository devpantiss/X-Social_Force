"use client";

import { useEffect, useMemo, useState } from "react";

type Geometry = { type: "Polygon" | "MultiPolygon"; coordinates: number[][][] | number[][][][] };
type DistrictFeature = { type: "Feature"; properties: { district_name: string }; geometry: Geometry };
type GeoData = { type: "FeatureCollection"; features: DistrictFeature[] };

const districtFocus: Record<string, { focus: string; projects: number; assets: string; coverage: number }> = {
  Kendujhar: { focus: "Mining & livelihoods", projects: 8, assets: "4,820", coverage: 94 },
  Sundargarh: { focus: "Industry & tribal development", projects: 7, assets: "3,640", coverage: 91 },
  Mayurbhanj: { focus: "Forestry & communities", projects: 6, assets: "3,180", coverage: 88 },
  Khordha: { focus: "Urban systems & governance", projects: 9, assets: "5,240", coverage: 97 },
  Koraput: { focus: "Livelihoods & agriculture", projects: 5, assets: "2,760", coverage: 86 },
  Kalahandi: { focus: "Water & nutrition", projects: 4, assets: "2,140", coverage: 82 },
  Rayagada: { focus: "Tribal development", projects: 5, assets: "2,390", coverage: 89 },
  Ganjam: { focus: "Climate & coastal resilience", projects: 6, assets: "3,010", coverage: 90 },
};

const preferredByMode: Record<string, string> = {
  hero: "Kendujhar", gis: "Jajapur", surveys: "Koraput", projects: "Sundargarh",
  expertise: "Mayurbhanj", services: "Khordha", about: "Khordha", insights: "Kalahandi",
  careers: "Rayagada", contact: "Khordha",
};

const highlightedDistricts = new Set(["Jajapur", "Kendujhar", "Sundargarh", "Kalahandi"]);
const pulsingMapModes = new Set(["hero", "gis"]);
const districtTooltipWidth: Record<string, number> = {
  Jajapur: 68,
  Kendujhar: 78,
  Sundargarh: 92,
  Kalahandi: 82,
};

function allRings(geometry: Geometry): number[][][] {
  if (geometry.type === "Polygon") return geometry.coordinates as number[][][];
  return (geometry.coordinates as number[][][][]).flat();
}

function niceName(name: string) {
  return name === "Kendujhar" ? "Keonjhar" : name === "Baleshwar" ? "Balasore" : name === "Anugul" ? "Angul" : name === "Jajapur" ? "Jajpur" : name;
}

export function OdishaMap({ mode = "gis", compact = false }: { mode?: string; compact?: boolean }) {
  const [data, setData] = useState<GeoData | null>(null);
  const [selected, setSelected] = useState(preferredByMode[mode] || "Kendujhar");

  useEffect(() => {
    let live = true;
    fetch("/odisha-districts-lite.geojson").then(r => r.json()).then(value => { if (live) setData(value); }).catch(() => {});
    return () => { live = false; };
  }, []);

  const map = useMemo(() => {
    if (!data) return null;
    const coords = data.features.flatMap(f => allRings(f.geometry).flat());
    const lons = coords.map(c => c[0]); const lats = coords.map(c => c[1]);
    const minLon = Math.min(...lons), maxLon = Math.max(...lons), minLat = Math.min(...lats), maxLat = Math.max(...lats);
    const pad = 28, width = 720, height = 620;
    const usableW = width - pad * 2, usableH = height - pad * 2;
    const dataRatio = (maxLon - minLon) / (maxLat - minLat), boxRatio = usableW / usableH;
    const drawW = dataRatio > boxRatio ? usableW : usableH * dataRatio;
    const drawH = dataRatio > boxRatio ? usableW / dataRatio : usableH;
    const offX = (width - drawW) / 2, offY = (height - drawH) / 2;
    const project = ([lon, lat]: number[]) => [offX + ((lon - minLon) / (maxLon - minLon)) * drawW, offY + ((maxLat - lat) / (maxLat - minLat)) * drawH];
    const pathFor = (feature: DistrictFeature) => allRings(feature.geometry).map(ring => ring.map((point, i) => `${i ? "L" : "M"}${project(point)[0].toFixed(1)},${project(point)[1].toFixed(1)}`).join(" ") + " Z").join(" ");
    const centroid = (feature: DistrictFeature) => {
      const points = allRings(feature.geometry).flat();
      return project([points.reduce((s,p) => s + p[0], 0) / points.length, points.reduce((s,p) => s + p[1], 0) / points.length]);
    };
    return { paths: data.features.map(feature => ({ feature, d: pathFor(feature), center: centroid(feature) })) };
  }, [data]);

  const selectedIndex = data?.features.findIndex(f => f.properties.district_name === selected) ?? 0;
  const current = districtFocus[selected] || {
    focus: mode === "surveys" ? "Field research programme" : mode === "gis" ? "Spatial planning" : "Development intelligence",
    projects: 2 + ((selectedIndex + 30) % 5), assets: (1180 + ((selectedIndex + 30) * 173) % 2600).toLocaleString("en-IN"), coverage: 74 + ((selectedIndex + 30) % 21),
  };
  const focusedPath = map?.paths.find(({ feature }) => feature.properties.district_name === selected);

  return (
    <div className={`odisha-map odisha-map-${mode} ${compact ? "is-compact" : ""}`}>
      <div className="odisha-map-toolbar">
        <span>Odisha district explorer</span>
        <span className="map-live">Select any district</span>
      </div>
      <div className="odisha-map-body">
        <div className="odisha-map-canvas">
          <div className="map-coordinates"/>
          {map ? <svg className="odisha-geometry" viewBox="0 0 720 620" role="img" aria-label="Interactive district map of Odisha">
            <g className="district-group">
              {map.paths.map(({ feature, d }) => {
                const name = feature.properties.district_name;
                const isPulsingMap = pulsingMapModes.has(mode);
                const isHighlightedDistrict = isPulsingMap && highlightedDistricts.has(name);
                const isVisuallySelected = selected === name && (!isPulsingMap || isHighlightedDistrict);
                return <path key={name} d={d} className={[isVisuallySelected ? "selected" : "", isHighlightedDistrict ? "focus-highlight" : ""].filter(Boolean).join(" ")} tabIndex={0} role="button" aria-label={`Select ${niceName(name)} district`} onClick={() => setSelected(name)} onFocus={() => setSelected(name)}><title>{niceName(name)}</title></path>;
              })}
            </g>
            {mode === "gis" && focusedPath && highlightedDistricts.has(selected) && <g className="map-radar-focus" transform={`translate(${focusedPath.center[0].toFixed(1)} ${focusedPath.center[1].toFixed(1)})`} aria-hidden="true">
              <circle className="radar-focus-ring ring-one" r="12" />
              <circle className="radar-focus-ring ring-two" r="12" />
              <circle className="radar-focus-ring ring-three" r="12" />
              <circle className="radar-focus-lock" r="34" />
              <g className="radar-focus-crosshair">
                <line x1="-47" y1="0" x2="-28" y2="0" />
                <line x1="28" y1="0" x2="47" y2="0" />
                <line x1="0" y1="-47" x2="0" y2="-28" />
                <line x1="0" y1="28" x2="0" y2="47" />
              </g>
              <circle className="radar-focus-core" r="5" />
            </g>}
            {pulsingMapModes.has(mode) && <g className="district-tooltips" aria-hidden="true">
              {map.paths.filter(({ feature }) => highlightedDistricts.has(feature.properties.district_name)).map(({ feature, center }) => {
                const name = feature.properties.district_name;
                const label = niceName(name);
                const width = districtTooltipWidth[name];
                return <g className="district-tooltip" key={name} transform={`translate(${center[0].toFixed(1)} ${center[1].toFixed(1)})`}>
                  <circle className="district-ping" r="4" />
                  <circle className="district-marker" r="4" />
                  <path d="M0,-6 L0,-17" />
                  <rect x={-width / 2} y="-42" width={width} height="25" rx="12.5" />
                  <text x="0" y="-29.5" textAnchor="middle" dominantBaseline="middle">{label}</text>
                </g>;
              })}
            </g>}
          </svg> : <div className="map-loading"><span/><b>Loading district intelligence</b></div>}
          <div className="map-north">N<br/><span>↑</span></div>
          <div className="map-selection" aria-live="polite"><span><small>SELECTED DISTRICT</small><strong>{niceName(selected)}</strong><em>{current.focus}</em></span><b>{current.coverage}%<small>coverage</small></b></div>
        </div>
      </div>
      <div className="map-footnote">30 districts · Click or use Tab to explore <span>Illustrative capability data</span></div>
    </div>
  );
}
