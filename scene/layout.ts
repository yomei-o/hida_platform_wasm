// Where everything is, in metres. y up, ground at 0. The tracks run north
// (-z, toward Toyama) to south (+z, toward Takayama); east is +x, where the
// station building and the town centre's road are.
export const RAIL=0.33          // top of the rail
export const PLAT=1.2           // platform top, and the station building's floor
export const TOWN=1.05          // the town east of the tracks (forecourt, roads)
export const DECK=5.6           // footbridge floors (about 5.2 m over the rails)

export const T1=0, T2=-4.2, T3=-14.0          // through tracks: 1, 2, 3
export const SIDINGS=[-18.5,-23.0]            // the old yard, west of track 3
export const EDGE=1.55                        // platform edge from a track centre

// Platform 1 (side platform, station side) and the island (2 and 3).
export const P1={x0:T1+EDGE,x1:7.2,z0:-58,z1:62}
export const ISL={x0:T3+EDGE,x1:T2-EDGE,z0:-52,z1:50}

// Station building.
export const BLD={x0:7.2,x1:17.4,z0:-10,z1:10}

// Footbridge inside the station, between platform 1 and the island.
export const FB={z0:-25.3,z1:-22.7,stairLen:7.8,stairW:2.0}
export const FB_P1X=5.7, FB_ISLX=(ISL.x0+ISL.x1)/2

// The public footbridge north of the station, over all tracks.
export const NB={z0:-96.2,z1:-93.8,x0:-30,x1:16,flight:5.1,landing:1.6}

// The train: two diesel cars on track 1, stopped with the front at z=-30.
export const TRAIN={car:21.3,cars:2,front:-30}
export const TRAIN_LEN=TRAIN.car*TRAIN.cars
export const TRAIN_REST=TRAIN.front+TRAIN_LEN/2
