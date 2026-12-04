import footerData from "../mockData/footerData";

const Copyright = () => {
  const { copyright } = footerData;

  return <p>{copyright}</p>;
};

export default Copyright;