# hida_platform_wasm

岐阜県飛騨市の **JR 高山本線 飛騨古川駅**を歩ける 3D シーンです。
『君の名は。』の舞台として知られる駅を、**WebGL も WebGPU も使わず**、C++ のソフトウェアラスタライザ（WASM）で描きます。
描画部分は [tokyo_platform_wasm](https://github.com/yomei-o/tokyo_platform_wasm)（高円寺駅）から持ってきました。

デモ（GitHub Pages を `docs/` で公開した場合）: https://yomei-o.github.io/hida_platform_wasm/ ・
[夕暮れから](https://yomei-o.github.io/hida_platform_wasm/?t=dusk) ・ [冬から](https://yomei-o.github.io/hida_platform_wasm/?t=snow) ・
[計測表示つき](https://yomei-o.github.io/hida_platform_wasm/?perf=1)

操作: `WASD` で歩く、マウスで見回す（クリックで固定）、`T` で **夏の昼 → 夕暮れ → 冬・雪**、`R` で最初の位置、`P` で計測表示、`F` で全画面。

## three.js 版（見た目の基準）

https://yomei-o.github.io/hida_platform_wasm/three/ — WebGL で描く版です。先にこちらで見た目を作り込み、WASM 版をそれに合わせます。

- 地形は国土地理院の標高（駅の周りは 5 m メッシュ）、地面は航空写真、町は国土地理院の建物の形（約 1 万 2 千棟）から作ります。
- 線路 3 本（1・2 番線の間に融雪溝）、単式ホーム・島式ホーム、駅舎、構内の跨線橋（駅舎の南東）、北西の公共の跨線橋を、
  国土地理院と OpenStreetMap の位置どおりに置いています。
- 「跨線橋から」は北西の跨線橋から南東を見下ろす、よく撮られる構図です（画角は写真に合わせて水平 40° 程度）。
- `node bake/viewer.mjs shot photo out.png` で同じ画を PNG に描けます（Playwright の Chromium）。

## 歩ける範囲

- **北の跨線橋**（スタート地点）: 全部の線路をまたぐ歩道橋。駅と山を見下ろす定番の眺め。両端の階段で地上へ
- **駅前通り → 駅前広場 → 駅舎**（待合室、改札、時刻表）
- **1番線**（駅舎側の単式ホーム）と、**構内の跨線橋**を渡った **2・3番線**（島式ホーム）

駅舎は Wikimedia Commons の写真を見て作っています: クリーム色の洋風の建物に緑の金属屋根、正面の丸みのある切妻とアーチ窓、
アーチの玄関、壁の足元の海鼠壁、南側の平屋と屋根の上の駅名板、茶色の敷石に白い線の駅前広場、行灯風の街灯、赤いポスト。
跨線橋の中は白い壁と市松模様の床です。2面3線の配置、駅名標の隣の駅（杉崎・飛騨国府）、のりばの方面も実際に合わせています。
寸法は写真からの推定で、実物の測量ではありません。

列車（2両の気動車）が 150 秒ごとに高山方面から 1番線に入り、40 秒停まって富山方面へ出ていきます。

## 画づくり

- 昼は午後の斜光（南西の低い太陽）、夕暮れは西の尾根すれすれの太陽、冬は曇り。
- 描いたあとに、太陽の方向ほど明るく光る大気（距離で濃くなる）、ブルーム（明るい所のにじみ）、
  色の調整（影は青く、光は暖かく、彩度とコントラストを少し上げる）、細かい粒子をかけます。
- 画角は少し狭め（横長で縦 50° 前後）にして、駅の後ろの山を大きく見せます。
- 最初は北の跨線橋から線路の先の駅を見る構図。1番線に列車が停まっていて、しばらくするとこちらへ走ってきます。

## しくみ

- シーンは `scene/` の TypeScript が three.js のメッシュとして組み立てます（GPU は使いません）。夏（昼・夕暮れ）と冬（雪）の 2 つを作り、材質ごとにまとめてから WASM に渡します。
- 描画は `src/` の C++ です。光は**頂点ごとに読み込み時に一度だけ**計算します。
  - 太陽: 2048² の影マップ（時間帯ごと）で、画素ごとに影を付けます。
  - 空: 上半球の 48 方向から正射影の深度マップを描き、各頂点から空が見えるかを調べて、空のパノラマの明るさを足し合わせます（元の作品の光の probe の代わり）。
- 歩く処理は「歩ける面」（平らな床と、階段の坂）の集まりで、高さを持てます。跨線橋の下のホームと、上の通路を区別します。
- マルチスレッドで描きます（`docs/sw.js` で cross-origin isolation にします）。使えない環境では 1 スレッド版で動きます。描画の解像度は約 30ms に収まるよう自動で変わります。
- URL オプション: `?t=day|dusk|snow`、`?perf=1`、`?scale=0.5`（解像度を固定）、`?st`（1 スレッド版）。

## 中身

| | |
|---|---|
| `scene/` | 駅のモデル（`layout.ts` に寸法、`building.ts` 駅舎と駅前、`tracks.ts` `station.ts` `town.ts` `terrain.ts` `train.ts`）。`merge.ts` が材質ごとにまとめ、色むらと足元の汚れを付けます |
| `src/` | C++ レンダラと WASM の API（`hida.h`、`scene.cpp` が光、`render.cpp` が描画、`app.cpp` が歩行と列車） |
| `bake/` | シーンの書き出し（`export.ts`）、Node での書き出し、空・テクスチャ・ページのビルド、ブラウザでの確認 |
| `web/` | ページの入口（`main.ts`） |
| `tools/` | ネイティブで PNG を描く `shot.cpp`、歩行の経路を確かめる `walk.cpp` |
| `assets/` | 空の HDR と表面の写真（CC0） |
| `docs/` | GitHub Pages |

## ビルド

Node.js と [Emscripten](https://emscripten.org/)（`em++` が PATH にあるか、`EMSDK=` で指定）が要ります。

```sh
sh build/web.sh                         # docs/ を全部作る（空、テクスチャ、app.js、hida{,_mt}.wasm）
cd bake && node bake.mjs                # シーンを .cache/scene.bin に書き出す
sh build/native.sh                      # 確認用の build/native/shot（clang / g++）
build/native/shot .cache/scene.bin docs out.png dusk           # スタート地点を夕暮れで
build/native/shot .cache/scene.bin docs out.png day 4 2.76 20 0 -.05   # 1番線（x y z yaw pitch）
cd bake && node check.mjs               # WebGL/WebGPU を切った Chrome で docs/ を開いてスクリーンショット
```

ライセンス: MIT（`LICENSE`）。素材は CC0（`CREDITS.md`）。
