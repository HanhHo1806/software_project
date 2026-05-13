import React from "react";
import DynamicProductDisplay from "../../SharedProductDisplay";

const IphoneDisplay = ({ categoryId = 1 }) => {
  return <DynamicProductDisplay categoryId={categoryId} />;
};

export default IphoneDisplay;
