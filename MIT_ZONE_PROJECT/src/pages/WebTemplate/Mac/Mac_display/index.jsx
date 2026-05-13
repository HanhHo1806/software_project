import React from "react";
import DynamicProductDisplay from "../../SharedProductDisplay";

const MacDisplay = ({ categoryId = 2 }) => {
  return <DynamicProductDisplay categoryId={categoryId} />;
};

export default MacDisplay;
