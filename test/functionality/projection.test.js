import { Bezier } from "../../src/bezier.js";

describe(`projections onto curves`, () => {
  test(`on distinguishes a hit at t=0 from a miss`, () => {
    var b = new Bezier([0, 0, 50, 0, 100, 0]);
    // The samples are one unit apart, so only the first one is within 0.1.
    expect(b.on({ x: 0, y: 0 }, 0.1)).toBe(0);
    expect(b.on({ x: 0, y: 1 }, 0.1)).toBe(false);
  });

  test(`on averages matching parameters and includes t=1`, () => {
    var b = new Bezier([0, 0, 50, 0, 100, 0]);
    expect(b.on({ x: 100, y: 0 }, 0.1)).toBe(1);
    expect(b.on({ x: 25.5, y: 0 }, 0.6)).toBeCloseTo(0.255);
  });

  test(`projects onto the correct on-curve point`, () => {
    var b = new Bezier([0, 0, 100, 0, 100, 100]);
    var projection = b.project({ x: 80, y: 20 });
    expect(projection).toEqual({
      x: 75,
      y: 25,
      t: 0.5,
      d: 7.0710678118654755,
    });
  });
});
