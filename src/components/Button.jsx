import React from "react";

const Button = ({
  text = "Click",
  bg = "bg-primary-orange",
  hover = "hover:bg-white hover:text-black",
  className = "",
}) => {
  return (
 <button
  className={`${bg} ${hover} transition-all text-white  px-8 py-3 font-semibold text-lg shadow-lg`}
>
      {text}
    </button>
  );
};

export default Button;