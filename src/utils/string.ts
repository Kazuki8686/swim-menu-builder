import stringWidth from "string-width";

export function padRightWidth(str: string, targetWidth: number): string {
  const currentWidth = stringWidth(str);
  if (currentWidth >= targetWidth) {
    return str;
  }
  const paddingNeeded = targetWidth - currentWidth;
  return str + ' '.repeat(paddingNeeded);
}
