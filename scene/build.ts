// Build every era of Hida-Furukawa Station as plain three.js meshes.
// Summer serves the day and the dusk eras (only the light differs); winter
// has the snow. Nothing here needs a GPU.
import * as T from 'three'
import { loadSurfaces, record, walkways, obstacles, type Season } from './kit'
import { buildTracks } from './tracks'
import { buildStation } from './station'
import { buildTown } from './town'
import { buildTerrain } from './terrain'
import { buildTrain } from './train'
import { mergeByMaterial } from './merge'
import { T1, NB, TRAIN_LEN, TRAIN_REST } from './layout'

export type Layout={spawn:number[],train:number[]}

export async function buildEras(readTexture:(name:string)=>Promise<T.Texture>,
  step:(what:string)=>Promise<void>|void=()=>{}) {
  await loadSurfaces(readTexture)
  await step('surfaces')
  const world=async(season:Season)=>{
    const g=new T.Group()
    buildTracks(g,season)
    buildStation(g,season)
    await step(season+' station')
    buildTown(g,season)
    buildTerrain(g,season)
    await step(season+' town')
    return mergeByMaterial(g)
  }
  walkways.length=0;obstacles.length=0
  record(true)
  const summer=await world('summer')
  record(false)
  const winter=await world('winter')
  const train=mergeByMaterial(buildTrain())
  await step('train')
  // Start on the public footbridge over track 1, looking south at the station.
  const layout:Layout={spawn:[T1-1.5,NB.z1-.5,Math.PI,-.03],train:[T1,TRAIN_REST,TRAIN_LEN,0]}
  return {eras:{day:summer,dusk:summer,snow:winter,train} as Record<string,T.Object3D>,
    obstacles,walkways,layout}
}
