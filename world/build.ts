// Everything on the real ground, shared by the WebGL viewer and the WASM
// page: load the GSI data, adjust the photos, build terrain, town, trees and
// the station. `io` hides fetch (browser) versus files (Node).
import * as T from 'three'
import { loadSurfaces, record, walkways, obstacles, setSeason, type Season } from '../scene/kit'
import { buildWalkways } from './walk'
import { Ground, parseDem, buildGround, processPhoto } from './ground'
import { buildTown, buildTrees } from './town'
import { buildStation, stationTrain } from './station'
import { toTrack, toWorld, P1, BLD, NB, DECK, T1, T2 } from './frame'

export type IO={
  bin:(name:string)=>Promise<ArrayBuffer>
  json:(name:string)=>Promise<any>
  image:(name:string)=>Promise<HTMLCanvasElement>   // decoded into a 2D canvas
  texture:(name:string)=>Promise<T.Texture>           // surface photos (kit)
}

// GSI buildings that the station model replaces.
export function skip(x:number,z:number){
  const {u,v}=toTrack(x,z)
  if(Math.abs(u)<450&&v>P1.v0-1.5&&v<30)return true
  if(u>BLD.u0-14&&u<30&&v>-10&&v<P1.v0)return true
  if(Math.abs(u-NB.u)<14&&v>-8&&v<70)return true
  if(u>NB.u-12&&u<NB.u+32&&v>-8&&v<0)return true
  if(u>-68&&u<-40&&v>24&&v<42)return true   // the white building left of the line (world/station.ts leftside)
  return false
}

// The view from the public footbridge down the line (the famous photo).
export const PHOTO_VIEW={u:NB.u+1.05,v:(T1+T2)/2+.3,y:DECK+1.62,yaw:-.01,pitch:-.115,fov:35}

export async function loadWorld(io:IO,step:(s:string)=>void|Promise<void>=()=>{},opts:{normals?:boolean,detail?:number,season?:Season}={}){
  const season=opts.season??'summer'
  setSeason(season)
  const [nearB,farB,town,nearP,farP]=await Promise.all([
    io.bin('dem_near.bin'),io.bin('dem_far.bin'),io.json('town.json'),io.image('photo_near.jpg'),io.image('photo_far.jpg')])
  await loadSurfaces(io.texture,opts.normals)
  // Walkways and obstacles are recorded in the track frame while building.
  walkways.length=0;obstacles.length=0
  record(true)
  await step('data')
  const ground=new Ground(parseDem(nearB),parseDem(farB))
  const world=new T.Group()
  world.add(buildGround(ground,processPhoto(nearP,640,ground,season),processPhoto(farP,5000,ground,season),opts.detail??1))
  await step('ground')
  world.add(buildTown(town,ground,skip))
  const raw=nearP.getContext('2d')!.getImageData(0,0,nearP.width,nearP.height)
  world.add(buildTrees(raw,640,ground,skip))
  await step('town')
  world.add(buildStation(season,false,ground))
  buildWalkways(ground)
  record(false)
  await step('station')
  return {world,train:stationTrain(),ground,walkways:[...walkways],obstacles:[...obstacles]}
}

// What the WASM renderer needs besides meshes: where to start, which way the
// train runs, the eye height and the lens.
export function wasmLayout(){
  const p=viewPose(PHOTO_VIEW),d=toWorld(1,0)
  return {spawn:[p.x,p.z,p.yaw,p.pitch],view:[d.x,d.z,PHOTO_VIEW.y,PHOTO_VIEW.fov]}
}

// Camera pose in world coordinates for a view given in the track frame.
export function viewPose(p:{u:number,v:number,y:number,yaw:number,pitch:number}){
  const w=toWorld(p.u,p.v),a=toWorld(1,0),b=toWorld(0,1)
  const dx=a.x*Math.cos(p.yaw)+b.x*Math.sin(p.yaw),dz=a.z*Math.cos(p.yaw)+b.z*Math.sin(p.yaw)
  // The WASM camera: yaw about y with 0 looking along -z.
  return {x:w.x,y:p.y,z:w.z,yaw:Math.atan2(-dx,-dz),pitch:p.pitch,dir:{x:dx,z:dz}}
}
