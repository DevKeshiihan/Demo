// Placeholder image generator for missing images
export const createPlaceholderDataUrl = (width = 400, height = 400, text = 'Image') => {
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'%3E%3Crect width='${width}' height='${height}' fill='%23ddd'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='24' fill='%23999'%3E${text}%3C/text%3E%3C/svg%3E`;
};

export default createPlaceholderDataUrl;
