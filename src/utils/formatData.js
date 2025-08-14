export const formatDate = (unixTime) => {
  if (!unixTime || unixTime === 0) return null;

  return new Date(unixTime * 1000).toLocaleTimeString("tr", {
    hour: "2-digit",
    minute: "2-digit",
  });
};
