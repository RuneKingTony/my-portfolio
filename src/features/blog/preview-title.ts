/** The longest post title the preview image has room for. */
export const maxTitleLength = 140;

/** Font size in px, smaller for longer titles so they stay above the byline. */
export const previewTitleSize = (title: string): number => {
  if (title.length <= 60) return 88;
  if (title.length <= 100) return 72;
  return 60;
};
