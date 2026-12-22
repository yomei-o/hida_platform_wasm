// Coordinates. World: metres, x east, z south, y up; origin at the station
// (36.2367306 N, 137.1896089 E), y = 0 at the rail level (about 495 m above sea).
// Track frame (u, v): u along the line, + toward Takayama (south-east);
// v across it, + toward the north-east. Fitted to the GSI track centrelines.
import * as T from 'three'

export const D={x:.7883,z:.6153}          // along the line (u)
export const N={x:.6153,z:-.7883}         // across it (v)
export const toWorld=(u:number,v:number)=>({x:u*D.x+v*N.x,z:u*D.z+v*N.z})
export const toTrack=(x:number,z:number)=>({u:x*D.x+z*D.z,v:x*N.x+z*N.z})
// A group whose local x = v and local z = u.
export function trackGroup(){
  const g=new T.Group()
  g.rotation.y=Math.atan2(D.x,D.z)
  return g
}

// The real layout (GSI tracks and buildings, OSM platforms and footbridges).
export const T1=9.45, T2=13.45, T3=21.4      // track centres (v)
export const P1={v0:3.9,v1:7.9,u0:-71,u1:71}  // platform 1, by the building (ends as in the photo from the footbridge)
export const ISL={v0:15.0,v1:19.85,u0:-71,u1:43}
export const RAIL=.16                         // rail top over the trackbed
export const PLAT=.92+RAIL                    // platform top
export const BLD={u0:-15,u1:8,v0:-8,v1:3.9}   // station building
export const FB_U=28.5                        // footbridge in the station
export const NB={u:-89.5,v0:-4.6,v1:34.6}     // public footbridge to the north-west
export const DECK=RAIL+5.6                    // footbridge floors

// Indirect light probes (bake/gi.mjs): a grid in the track frame over the
// walkable station area. Six irradiance directions per probe (±v, ±y, ±u).
export const GI={u0:-112,v0:-42,y0:-.5,nu:146,nv:66,ny:12,pu:1.25,pv:1.25,py:1.0}
