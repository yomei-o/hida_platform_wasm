// Where one can walk, in the track frame (x = v across, z = u along), the
// same frame the station is built in. The station building records its own
// rooms (scene/building.ts); this adds the platforms, both footbridges, the
// path along the yard and the forecourt, at the real ground's height.
import { floor, stairsX, stairsZ } from '../scene/kit'
import { Ground } from './ground'
import { toWorld, P1, ISL, BLD, NB, DECK, PLAT, FB_U } from './frame'

export function buildWalkways(ground:Ground){
  const h=(u:number,v:number)=>{const w=toWorld(u,v);return ground.height(w.x,w.z)}
  // Platforms.
  floor(P1.v0+.3,P1.u0+.2,P1.v1-.45,P1.u1-.3,PLAT)
  floor(ISL.v0+.45,ISL.u0+.2,ISL.v1-.45,ISL.u1-.3,PLAT)
  // Platform 1's north-west steps down to the path by the yard.
  stairsZ(P1.v0+.35,P1.v0+1.65,P1.u0+.25,P1.u0-1.95,PLAT,-.3)
  floor(-8,-76,P1.v0+1.8,P1.u0-1.8,-.3)
  // The footbridge in the station: deck, landings and both stairs (north-west).
  const fv0=P1.v0+.6,fv1=ISL.v1-1.2,fu0=FB_U-1.4,fu1=FB_U+1.4
  floor(fv0+.3,fu0+.3,fv1-.3,fu1-.3,DECK)
  for(const v of [P1.v0+1.6,ISL.v1-2.0]){
    floor(v-.7,fu0-.1,v+.7,fu0+.5,DECK)
    stairsZ(v-.7,v+.7,fu0,fu0-8.2,DECK,PLAT)
  }
  // The public footbridge: deck, the station-side landing, stairs to the
  // north-west, the long ramp toward the station, two flights on the far side.
  const u=NB.u,sv=NB.v0-1.3
  floor(NB.v0-.05,u-1.0,NB.v1+.05,u+1.0,DECK)
  floor(sv-1.0,u-1.45,NB.v0+.1,u+1.45,DECK)   // overlaps the stairs and the ramp
  stairsZ(sv-1.0,sv+1.0,u-1.3,u-11.3,DECK,-.3)
  stairsZ(sv-1.0,sv+1.0,u+1.3,u+1.3+29,DECK,-.3)
  const q1=NB.v1+9.5,q2=q1+1.6,q3=q2+9.5,mid=DECK/2
  stairsX(NB.v1,q1,u-1.0,u+1.0,DECK,mid)
  floor(q1-.05,u-1.0,q2+.05,u+1.0,mid)
  stairsX(q2,q3,u-1.0,u+1.0,mid,h(u,q3))
  floor(q3-.1,u-4,q3+8,u+4,h(u,q3+4))
  // The path along the yard, in front of the building, from the footbridge.
  floor(-10.8,u-12,-6.7,BLD.u1+14,-.3)
  floor(-6.8,u-12,-3.4,BLD.u0-14,-.3)
  // A gentle slope down/up to the forecourt, and the forecourt itself.
  const fc=h(-3,-24)
  stairsX(-10.8,-12.4,BLD.u0-20,BLD.u1+14,-.3,fc)
  floor(-40,-34,-12.3,24,fc)
  // Steps from the porch (the building's floor) to the path.
  stairsX(-9.05,-10.7,-6.1,-.9,1.2,-.3)
}
