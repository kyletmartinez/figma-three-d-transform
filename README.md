# Figma: 3D Transform for After Effects

Quickly export the `3D Transform` effect from Figma to After Effects.

## Install

1. Download or clone this repository
2. In the Figma desktop app, go to **Plugins > Development > Import plugin from manifest...**
3. Select `manifest.json`

## Use

1. In Figma, select a layer that has a 3D Transform applied
2. Run the plugin and click **Download**
3. Save **Apply-Transform.jsx** somewhere easily accessible
4. In After Effects, select the layer to apply the 3D Transform to
5. Go to **File > Scripts > Run Script File...** and select **Apply-Transform.jsx**

## Limitations

Version `1.0.0` supports `Rotation X`, `Rotation Y` and `Rotation Z` from 3D Transform, plus the layer's regular `Rotation` (under `Position` in Figma).

- `Depth`, `Origin Point` and perspective are ignored
- Only the first selected layer is used, in both Figma and After Effects
- Angles are rounded to two decimal places
- Existing Orientation and Rotation values in After Effects are overwritten

## Science

Figma's [Transform3d](https://developers.figma.com/docs/plugins/api/Transform3d/) follows the CSS transform order: `translateZ`, `rotateX`, `rotateY`, `rotateZ`.

Luckily, After Effects processes a 3D layer in a matching order:

**Position** > **Orientation** > **X Rotation** > **Y Rotation** > **Z Rotation**

Because **Orientation** comes before the individual rotations, it can hold Figma's regular 2D rotation without breaking the order of operations.

Some signs also need to flip. Positive Z points toward the viewer in Figma but away from the viewer in After Effects, which reverses X and Y rotation. Figma's 2D rotation is also counterclockwise, while After Effects rotates clockwise.

| Figma             | After Effects            |
|-------------------|--------------------------|
| Rotation `r`      | Orientation `[0, 0, -r]` |
| 3D Rotation X `x` | X Rotation `-x`          |
| 3D Rotation Y `y` | Y Rotation `-y`          |
| 3D Rotation Z `z` | Z Rotation `z`           |

## License

Released under the [MIT License](LICENSE).