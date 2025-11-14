import React from "react";
import AccordionFaqBasic from "@/components/motion/Accordion/AccordionFaqBasic";
import AccordionFilter from "@/components/motion/Accordion/AccordionFilter/AccordionFilter";

const page = () => {
  return (
    <div className='main'>
      <div className='container'>
        <h1>Accordion</h1>
        <AccordionFaqBasic />
        <AccordionFilter />
      </div>
    </div>
  );
};

export default page;
