/*
  Draws contour lines, like the ones on a hiking map.

  The land is made of a few smooth hills. A contour line joins all the points that share the
  same height. To find it, we lay a grid over the land and look at each small square: if one
  corner is below the line's height and the next is above it, the line crosses that side.
  Joining the crossings gives a short piece of the line. This is called "marching squares".
*/

export interface Hill {
  x: number;
  y: number;
  radiusX: number;
  radiusY: number;
  height: number;
}

type Point = [x: number, y: number];

/** The height of the land at one point: the sum of what every hill adds there. */
export function elevation(hills: Hill[], x: number, y: number): number {
  return hills.reduce((total, hill) => {
    const distanceX = (x - hill.x) / hill.radiusX;
    const distanceY = (y - hill.y) / hill.radiusY;
    return total + hill.height * Math.exp(-(distanceX ** 2 + distanceY ** 2));
  }, 0);
}

/** Returns the contour lines at one height, as the text of an SVG path. */
export function contourPath(
  hills: Hill[],
  size: { width: number; height: number },
  level: number,
  step = 12,
): string {
  let path = '';

  for (let y = 0; y < size.height; y += step) {
    for (let x = 0; x < size.width; x += step) {
      const corners: Point[] = [
        [x, y],
        [x + step, y],
        [x + step, y + step],
        [x, y + step],
      ];
      const crossings: Point[] = [];

      corners.forEach((from, i) => {
        const to = corners[(i + 1) % 4];
        const fromHeight = elevation(hills, ...from) - level;
        const toHeight = elevation(hills, ...to) - level;

        if (fromHeight > 0 !== toHeight > 0) {
          // How far along this side the line crosses, from 0 to 1.
          const ratio = fromHeight / (fromHeight - toHeight);
          crossings.push([
            from[0] + ratio * (to[0] - from[0]),
            from[1] + ratio * (to[1] - from[1]),
          ]);
        }
      });

      // A line that enters a square also leaves it, so crossings come in pairs.
      for (let i = 0; i < crossings.length; i += 2) {
        const [start, end] = [crossings[i], crossings[i + 1]];
        path += `M${round(start)}L${round(end)}`;
      }
    }
  }

  return path;
}

function round([x, y]: Point): string {
  return `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`;
}
