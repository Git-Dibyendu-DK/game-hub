import noIMage from "../assets/No-Image-Placeholder.svg";

const getCroppedImageUrl = (url: string) => {
  if (!url) return noIMage;
  const target = "media/";
  const indx = url.indexOf(target) + target.length;
  return url.slice(0, indx) + "crop/600/400/" + url.slice(indx);
};

export default getCroppedImageUrl;
