# Bézier Curve Playground

Drag three control points and trace how linear interpolation constructs a quadratic Bézier curve.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/bezier-curve-playground/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

Move the control point to reshape the curve. At t=0 and t=1, the point coincides with the first and last handles. The intermediate construction follows de Casteljau interpolation.

Select **Show the two subcurves** to split at the current parameter. The dashed control polygons describe two quadratic segments that reproduce the same curve and meet exactly at the selected point.

## Verify

Run the following command with Node.js 22 or newer.

    node --test
