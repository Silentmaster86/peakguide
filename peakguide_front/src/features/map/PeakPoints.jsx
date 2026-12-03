import { useCallback, useMemo, useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { Marker, Popup, useMap } from 'react-leaflet';
import { latLngBounds } from 'leaflet';
import { clusterIcon, mapIcon } from './presentation';

// Peak markers with zoom-dependent grouping of nearby points; `peaks` need a `point` [lat, lon].
// `popupPadding` keeps popups clear of the page's map controls.
export default function PeakPoints({ peaks, ui, popupPadding = [[12, 165], [12, 48]] }) {
 const map = useMap();
 const subscribeToZoom=useCallback(notify=>{
  map.on('zoomend',notify);
  return()=>map.off('zoomend',notify);
 },[map]);
 // Also observes a fit that happened before this sibling subscribed to events.
 const zoom=useSyncExternalStore(subscribeToZoom,()=>map.getZoom());
 // Merge nearby projected points, including neighbors across grid boundaries.
 const groups = useMemo(()=>{
  const clusters=[];
  for (const peak of peaks) {
   const point={...peak,pixel:map.project(peak.point,zoom)};
   const matches=zoom>=13?[]:clusters.filter(group=>group.some(p=>p.pixel.distanceTo(point.pixel)<48));
   const merged=[point,...matches.flat()];
   for(const match of matches) clusters.splice(clusters.indexOf(match),1);
   clusters.push(merged);
  }
  return clusters.map(items=>[items.map(p=>p.slug).sort().join('|'),items]);
 },[map,peaks,zoom]);
 function expandGroup(items) {
  const currentZoom=map.getZoom();
  const bounds=latLngBounds(items.map(p=>p.point));
  const fitZoom=Math.min(map.getBoundsZoom(bounds,false,[70,70]),Math.max(14,currentZoom+2));
  // A transitive group can span the whole viewport. Fitting the same bounds
  // then makes no progress; always zoom further, without an intermediate zoom out.
  const nextZoom=Math.min(map.getMaxZoom(),fitZoom<=currentZoom?currentZoom+2:fitZoom);
  map.setView(bounds.getCenter(),nextZoom,{animate:false});
 }
 return groups.map(([key,items])=>{
  const center=items.reduce((a,p)=>[a[0]+p.point[0]/items.length,a[1]+p.point[1]/items.length],[0,0]);
  return <Marker key={key} position={center} icon={items.length>1?clusterIcon(items.length):mapIcon('peak')} title={items.length>1?`${ui.group} (${items.length})`:items[0].peak_name} alt={items.length>1?`${items.length}`:items[0].peak_name}>
   <Popup className="pg-map-popup" maxWidth={240} minWidth={140} autoPanPaddingTopLeft={popupPadding[0]} autoPanPaddingBottomRight={popupPadding[1]}>
    {items.length>1?<><button type="button" onClick={()=>expandGroup(items)}>{ui.group} ({items.length})</button><ul>{items.map(p=><li key={p.slug}><Link to={`/peaks/${p.slug}`}>{p.peak_name}</Link> · {p.elevation_m} m</li>)}</ul></>:<>
     <span className="pg-popup-category">{ui.peak}</span><h3>{items[0].peak_name}</h3><p className="pg-popup-altitude">{items[0].elevation_m} m</p><p>{items[0].range_name}</p><Link className="pg-popup-link" to={`/peaks/${items[0].slug}`}>{ui.details}</Link>
    </>}
   </Popup>
  </Marker>;
 });
}
