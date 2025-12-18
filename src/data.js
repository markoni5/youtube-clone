export const api_key = "AIzaSyDXarwv2ZYP4V-C38BtjQw4RgVc0W6iOFY";
export const converter = (value) => {
  if (value >= 1000000) {
    return Math.floor(value / 1000000) + "M";
  } else if (value >= 1000) {
    return Math.floor(value / 1000) + "K";
  } else {
    return value;
  }
};
