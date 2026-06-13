import {
  FaHome,
  FaCalendarAlt,
  FaFolder,
  FaBuilding,
  FaClipboardList,
  FaQuestionCircle,
} from "react-icons/fa";

const sidebarItems = [
  {
    id: 1,
    title: "Services",
    icon: FaHome,
    active: true,
  },
  {
    id: 2,
    title: "Home",
    icon: FaCalendarAlt,
    active: false,
  },
  {
    id: 3,
    title: "Calendar",
    icon: FaFolder,
    active: false,
  },
  {
    id: 4,
    title: "Files",
    icon: FaBuilding,
    active: false,
  },
  {
    id: 5,
    title: "Companies",
    icon: FaClipboardList,
    active: false,
  },
  {
    id: 6,
    title: "FAQs",
    icon: FaQuestionCircle,
    active: false,
  },
];

export default sidebarItems;