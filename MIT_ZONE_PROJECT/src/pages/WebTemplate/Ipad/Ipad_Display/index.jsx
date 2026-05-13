import React from "react";
import DynamicProductDisplay from "../../SharedProductDisplay";

const IpadDisplay = ({ categoryId = 3 }) => {
  return <DynamicProductDisplay categoryId={categoryId} />;
};

export default IpadDisplay;
