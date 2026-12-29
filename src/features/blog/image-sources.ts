const widths = [400, 800, 1200, 1600];

/** The sizes of one Sanity image to offer, none wider than the original. */
export function imageSources(url: string, width: number) {
  const sized = (w: number) => `${url}?w=${w}&auto=format`;
  const offered = [
    ...widths.filter((w) => w < width),
    Math.min(width, widths.at(-1) ?? width),
  ];
  return {
    src: sized(Math.min(width, 800)),
    srcSet: offered.map((w) => `${sized(w)} ${w}w`).join(', '),
  };
}
