# 素材のクレジット

## 空と表面（CC0）

[Poly Haven](https://polyhaven.com/license) の CC0 素材です（`assets/`、`docs/textures/`、`docs/sky_*.bin`）。
norio/tokyo-platform で使われていたものから選んで縮小しています。

- [Qwantani Sunrise](https://polyhaven.com/a/qwantani_sunrise_puresky)、[Kloofendal 48d Partly Cloudy](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky) — Greg Zaal、Jarod Guest
- [Concrete Floor](https://polyhaven.com/a/concrete_floor)、[Forest Floor](https://polyhaven.com/a/forest_floor) — eye-candy.xyz
- [Concrete Floor Worn 001](https://polyhaven.com/a/concrete_floor_worn_001) — Dimitrios Savva、Rico Cilliers
- [Asphalt 02](https://polyhaven.com/a/asphalt_02)、[Concrete Moss](https://polyhaven.com/a/concrete_moss) — Rob Tuytel
- [Corrugated Iron](https://polyhaven.com/a/corrugated_iron) — Dimitrios Savva、Jenelle van Heerden
- [Rusty Metal 04](https://polyhaven.com/a/rusty_metal_04)、[Gravel Stones](https://polyhaven.com/a/gravel_stones)（バラスト）— Amal Kumar

冬の曇り空（`sky_overcast.bin`）は `bake/sky.mjs` が作るものです。
瓦、漆喰、杉板、点字ブロック、駅名標などの模様は `scene/` のコードが Canvas に描いています。

## 参考にした写真（このリポジトリには含みません）

駅舎・跨線橋・待合室の形と色は、Wikimedia Commons の [Category:Hida-Furukawa Station](https://commons.wikimedia.org/wiki/Category:Hida-Furukawa_Station) などの写真
（kahusi、Asturio Cantabrio ほかの各作者、CC BY / CC BY-SA）を見て作りました。

## 地形・建物・航空写真・地図（three.js 版 `docs/three/`）

- 標高（DEM5A・DEM10B）、建物と道路（ベクトルタイル）、航空写真（シームレス空中写真）:
  出典 [国土地理院](https://maps.gsi.go.jp/development/ichiran.html)。`bake/data.mjs` が取得してローカル座標に変換し、`assets/data/` に置いています。
- 線路・ホーム・跨線橋の位置: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors（ODbL）を参考に、国土地理院の線路データで合わせています。
