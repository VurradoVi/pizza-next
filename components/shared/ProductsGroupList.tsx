import { cn } from "@/lib/utils";
import ProductCard from "./productCard";
import { Title } from "./title";

interface Props {
    title: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    items: any[];
    className?: string
    categoryId: number
}
export const ProductsGroupList: React.FC<Props> = ({ items, className, categoryId, title }) => (
  <div>
    <Title text={title} size="lg" className="font-extrabold mb-5" />
    <div className={cn("grid grid-cols-3 gap-[50px]", className)}>
      {items.map((item) => (
        <ProductCard key={item.id} id={item.id} imageUrl={item.imageUrl} name={item.name} price={item.items[0].price} description={item.description} />
      ))}
    </div>
  </div>
);
