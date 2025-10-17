import React from "react";

import SortPopup from "./sort-popup";
import { Container } from "./container";
import Categories from "./categories";

const TopBar = () => {
  return (
    <div className="sticky top-0 bg-white py-5 shadow-lg shadow-black/5 z-10">
      <Container className="flex justify-between items-center">
        <Categories />
        <SortPopup />
      </Container>
    </div>
  );
};

export default TopBar;
