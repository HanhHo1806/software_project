import React from "react";
import DynamicProductDisplay from "../../SharedProductDisplay";

const AccessoriesDisplay = ({ categoryId = 6 }) => {
  return <DynamicProductDisplay categoryId={categoryId} />;
};

export default AccessoriesDisplay;
