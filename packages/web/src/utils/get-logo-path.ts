const base = {
  small: "/images/source/",
  large: "/images/source_large/",
};

export const getLogoPath = (
  imageId: string,
  size: "small" | "large" = "small"
) => `${base[size]}${imageId}.png`;
