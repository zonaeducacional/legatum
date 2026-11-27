import { translate } from "../locale";
// The 3D / 2D map switch: a small tab over the minimap's top-left corner (the collapse tab holds the
// top-right), like Civ 6's strategic-view button beside its minimap. Only shown where 3D can run.
import { useState } from 'react';
import { canUse3d, useMapView } from './mapPrefs';

export function MapViewToggle() {
  const [can3d] = useState(canUse3d);
  const kind = useMapView((m) => m.kind);
  if (!can3d) return null;
  const to = kind === '3d' ? '2D' : '3D';
  return (
    <button type="button" className="minimap-toggle map-view-toggle" aria-label={translate("Show the {0} map (M)", String(to))} title={translate("Show the {0} map (M)", String(to))}
      onClick={() => useMapView.getState().toggle()}>
      {kind === '3d' ? '2D' : '3D'}
    </button>
  );
}
