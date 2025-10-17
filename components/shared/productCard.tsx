/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import React from "react";
import { Title } from "./title";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";

interface Props {
    id: number
    imageUrl: string;
    name: string;
    price: string;
    description: string;
}

const ProductCard: React.FC<Props> = ({ imageUrl, name, price, description, id}) => {
  return (
    <div>
      <Link href={`/product/${id}`}>
        <div className="flex justify-center p-6 bg-secondary rounded-lg h-[260px]">
          <img className="w-[215px] h-[215px]" src={imageUrl} alt={name} />
        </div>

        <Title text={name} size="sm" className="mt-4 mb-1 font-bold" />

        <p className="text-sm text-gray-400">{description}</p>

        <div className="flex justify-between items-center mt-4">
          <span className="font-bold text-[20px]">от <b>{price} ₽</b></span>
          <Button variant='secondary' className="text-base font-bold"><Plus size={20}/>Добавить</Button>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
