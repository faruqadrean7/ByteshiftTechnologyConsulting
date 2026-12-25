import { sectorNames } from "@/content/sectors";

export function SectorGrid() {
  return <div className="sector-grid">
    {sectorNames.map((sector, index) => <div className="sector" key={sector}>
      <span>{String(index + 1).padStart(2, "0")}</span><strong>{sector}</strong>
    </div>)}
  </div>;
}
