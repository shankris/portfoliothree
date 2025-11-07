// components/motion/AnimatedTabs/tabsData.js
import TabContent from "./TabContent";

// Data for the content cards displayed in each tab
export const cardsData = ["Yosemite", "New York", "Chicago", "Miami"];

// Main data for the tabs
export const tabsData = [
  {
    title: "Flights",
    id: "flights",
    icon: "✈️",
    color: "#5d5dff",
    content: TabContent, // Reference the content component
  },
  {
    title: "Hotels",
    id: "hotels",
    icon: "🏨",
    color: "#67bb67",
    content: TabContent,
  },
  {
    title: "Cars",
    id: "cars",
    icon: "🚗",
    color: "#ffc107",
    content: TabContent,
  },
];
