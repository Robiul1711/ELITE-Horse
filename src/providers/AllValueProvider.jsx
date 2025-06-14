import { AllValueContext } from "@/context";
import React, { useEffect, useState } from "react";

const AllValueProvider = ({ children }) => {
  const [chooseOption, setChooseOption] = useState(() => {
    return localStorage.getItem("chooseOption") || "";
  });

  const [cardOption, setCardOption] = useState(() => {
    return localStorage.getItem("cardOption") || "";
  });

  // Persist to localStorage when values change
  useEffect(() => {
    localStorage.setItem("chooseOption", chooseOption);
  }, [chooseOption]);

  useEffect(() => {
    localStorage.setItem("cardOption", cardOption);
  }, [cardOption]);

  return (
    <AllValueContext.Provider
      value={{ chooseOption, setChooseOption, cardOption, setCardOption }}
    >
      {children}
    </AllValueContext.Provider>
  );
};

export default AllValueProvider;
