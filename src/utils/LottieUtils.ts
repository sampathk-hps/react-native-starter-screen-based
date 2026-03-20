export namespace LottieUtils {
  const hexToRgb = (hex: string): [number, number, number] => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? [
          parseInt(result[1], 16) / 255,
          parseInt(result[2], 16) / 255,
          parseInt(result[3], 16) / 255,
        ]
      : [0, 0, 0];
  };

  export const updateLottieColors = (
    animationData: any,
    colorMap: { [key: string]: string },
  ) => {
    const modifiedData = JSON.parse(JSON.stringify(animationData));

    const updateColors = (obj: any) => {
      if (Array.isArray(obj)) {
        obj.forEach(updateColors);
      } else if (obj && typeof obj === 'object') {
        // Handle layers with 'it' property (original structure)
        if (obj.nm && colorMap[obj.nm] && obj.it) {
          const fillItem = obj.it.find((item: any) => item.ty === 'fl');
          if (fillItem && fillItem.c && fillItem.c.k) {
            fillItem.c.k = hexToRgb(colorMap[obj.nm]);
          }
        }
        // Handle layers with 'shapes' property (Success.json structure)
        if (obj.nm && colorMap[obj.nm] && obj.shapes) {
          obj.shapes.forEach((shape: any) => {
            if (shape.ty === 'fl' && shape.c && shape.c.k) {
              if (Array.isArray(shape.c.k) && Array.isArray(shape.c.k[0])) {
                // Handle animated color values
                shape.c.k.forEach((keyframe: any) => {
                  if (keyframe.s) {
                    keyframe.s = hexToRgb(colorMap[obj.nm]);
                  }
                });
              } else if (Array.isArray(shape.c.k)) {
                // Handle static color values
                shape.c.k = hexToRgb(colorMap[obj.nm]);
              }
            }
          });
        }
        Object.values(obj).forEach(updateColors);
      }
    };

    updateColors(modifiedData);
    return modifiedData;
  };
}
