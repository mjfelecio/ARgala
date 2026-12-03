import { Fragment } from 'react';
import { Marker, Polygon, type LatLng } from 'react-native-maps';
import { useTranslation } from 'react-i18next';
import { useCSSVariable } from 'uniwind';
import { getBundledArGeofence, type ArGeofence } from '@/features/destinations/ar-geofences';
import { destinationName, listFeaturedDestinations } from '@/features/destinations/catalog';
import { entranceTarget } from '@/features/destinations/entrance-arrival';
import type { Language } from '../../../supabase/functions/_shared/contracts';
import { PlaceCallout } from './place-callout';

export function mapPolygons(geometry: ArGeofence['geometry']) {
  const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  const toLatLng = ([longitude, latitude]: readonly [number, number]): LatLng => ({ latitude, longitude });
  return polygons.map(([shell, ...holes]) => ({ coordinates: shell.map(toLatLng), holes: holes.map(ring => ring.map(toLatLng)) }));
}

const overlays = listFeaturedDestinations().flatMap(destination => {
  if (destination.id === 'pilot-aclc') return [];
  const geofence = getBundledArGeofence(destination.id);
  return [{
    destination,
    polygons: geofence ? mapPolygons(geofence.geometry) : [],
    entrance: entranceTarget(destination)?.point,
  }];
});

const entrancePin = require('../../../assets/map-pins/entrance.png') as number;
// The tick marks the entrance while the doorway badge stays clear of a coincident place pin.
const entranceAnchor = { x: 0.5, y: 0 };

export function FeaturedBoundaryOverlay({ language }: { language: Language }) {
  const { t } = useTranslation();
  const [teal, fill] = useCSSVariable(['--color-seafoam', '--color-map-featured-boundary-fill']) as string[];
  return overlays.map(({ destination, polygons, entrance }) => {
    const name = destinationName(destination, language);
    const description = t(destination.id === 'D10' ? 'map.approximateFeaturedEntrance' : 'map.featuredEntrance');
    return <Fragment key={destination.id}>
      {polygons.map(({ coordinates, holes }, index) => <Polygon key={index} coordinates={coordinates} holes={holes}
        strokeColor={teal} fillColor={fill} strokeWidth={2} geodesic={false} tappable={false} />)}
      {entrance && <Marker identifier={`debug-entrance:${destination.id}`} coordinate={entrance} image={entrancePin} anchor={entranceAnchor} zIndex={-1} tracksViewChanges={false}
        title={name} description={description}>
        <PlaceCallout name={name} description={description} />
      </Marker>}
    </Fragment>;
  });
}
