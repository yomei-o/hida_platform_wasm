// Just enough of a browser for the scene builders: 2D canvases and timers.
import { createCanvas } from '@napi-rs/canvas'
globalThis.self=globalThis
globalThis.window=globalThis
if(!globalThis.navigator)globalThis.navigator={userAgent:'node'}
globalThis.devicePixelRatio=1
globalThis.document={
  createElement(tag){
    if(tag!=='canvas')throw Error('createElement '+tag)
    return createCanvas(300,150)
  },
  createElementNS(_ns,tag){return this.createElement(tag)},
  querySelector(){return null},
  addEventListener(){},
  hidden:false,
}
globalThis.HTMLCanvasElement=class{}
globalThis.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),16)
