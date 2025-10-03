import { IoBarChartSharp } from "react-icons/io5";
import { FaWpforms } from "react-icons/fa";
import { FaUsersLine } from "react-icons/fa6";
import { TbCreditCardPay } from "react-icons/tb";
import { GrSelection } from "react-icons/gr";
import { AiOutlineAlipay } from "react-icons/ai";

const links = [
  {
    text: "topic test",
    path: ".",
    icon: <IoBarChartSharp />,
  },
  {
    text: "sectional test",
    path: "sectional-exam",
    icon: <GrSelection />,
  },

  {
    text: "all students",
    path: "all-student-list",
    icon: <FaWpforms />,
  },
  {
    text: "payed",
    path: "payed-students",
    icon: <TbCreditCardPay />,
  },
  {
    text: "create admin",
    path: "add-admin",
    icon: <FaUsersLine />,
  },
  {
    text: "Set Price",
    path: "set-price",
    icon: <AiOutlineAlipay />,
  },
];

export default links;
