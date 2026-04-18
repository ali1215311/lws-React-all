const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const formatDate = (dateString) => {
  return `${
    months[parseInt(dateString.split("-")[1]) - 1] +
    " " +
    dateString.split("-")[2]
  }`;
};
