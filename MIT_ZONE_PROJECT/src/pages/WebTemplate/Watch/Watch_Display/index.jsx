import React from "react";
import DynamicProductDisplay from "../../SharedProductDisplay";

const WatchDisplay = ({ categoryId = 4 }) => {
  return <DynamicProductDisplay categoryId={categoryId} />;
};

export default WatchDisplay;
