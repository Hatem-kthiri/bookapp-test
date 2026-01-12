import React, { useEffect } from "react";

const Test = () => {
  useEffect(() => {
    return () => {
      console.log("Hello world  !");
    };
  }, []);

  return <div>Test</div>;
};

export default Test;
