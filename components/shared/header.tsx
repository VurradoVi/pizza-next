import React from "react";
import { Button } from "../ui/button";

import { Container } from "./container";
import Image from "next/image";
import { ArrowRight, ShoppingCart, User } from "lucide-react";

const Header: React.FC = () => {
  return (
    <header className="border border-b py-8">
      <Container className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Image src="/icons8.png" alt="Logo" width={35} height={35} />
          <div className="flex flex-col">
            <h1 className="font-black text-2xl uppercase">Next Pizza</h1>
            <p className="text-sm text-gray-400 leading-3">
              вкусней уже некуда
            </p>
          </div>
        </div>
        <Button className="max-w-3xl">Search</Button>
        <div className="flex justify-between gap-4">
          <Button variant="outline" className="flex items-center gap-1">
            <User size={16} />
            Войти
          </Button>
          <div>
            <Button className="group relative">
              <b>520p</b>
              <span className="h-full w-px bg-white/30 mx-3" />
              <div className="flex items-center gap-1 transition duration-300 group-hover:opacity-0">
                <ShoppingCart className="h-4 w-4 relative" strokeWidth={2} />
                <b>3</b>
              </div>
              <ArrowRight className="w-4 absolute right-5 transition duration-300 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0" />
            </Button>
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Header;
