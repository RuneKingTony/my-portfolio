/** The dark theme's custom properties, read from globals.css for preview images. */
export function darkTokens(css: string): (name: string) => string {
  const root = /:root\s*\{([^}]*)\}/.exec(css)?.[1] ?? '';
  return (name) => {
    const value = new RegExp(String.raw`${name}:\s*([^;]+);`).exec(root)?.[1];
    if (value === undefined) throw new Error(`No colour ${name}`);
    return value;
  };
}
