import React from "react";
import DynamicProductDisplay from "../../SharedProductDisplay";

const HeadphoneDisplay = ({ categoryId = 5 }) => {
  return <DynamicProductDisplay categoryId={categoryId} />;
};

export default HeadphoneDisplay;
