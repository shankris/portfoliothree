import React from "react";
import Tabs1 from "@components/motion/Tabs/Tabs1";
import Tabs2 from "@components/motion/Tabs/Tab2/Tab2";
import Tabs2b from "@components/motion/Tabs/Tab2b/Tab2b";

const page = () => {
  return (
    <div>
      Tabs
      <Tabs1 />
      <Tabs2 />
      <br />
      <Tabs2b />
      <br />
      <br />
    </div>
  );
};

export default page;
