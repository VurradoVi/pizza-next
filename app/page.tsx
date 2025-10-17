import "@/app/globals.css";

import { Container } from "@/components/shared/container";
import Filters from "@/components/shared/filters";
import ProductCard from "@/components/shared/productCard";
import { ProductsGroupList } from "@/components/shared/ProductsGroupList";
import { Title } from "@/components/shared/title";
import TopBar from "@/components/shared/top-bar";

export default function Home() {
  return (
    <>
      <Container className="mt-10">
        <Title text="Все пиццы" size="lg" className="font-extrabold" />
      </Container>
      <TopBar />
      <Container className="mt-10 pb-14">
        <div className="flex gap-20">
          <div className="w-[250px]">
            <Filters />
          </div>
          <div className="flex-1">
            <div className="flex flex-col gap-16">
              <ProductsGroupList
                title={"Пицца"}
                items={[
                  {
                    id: 1,
                    name: "Маргарита",
                    imageUrl:
                      "https://media.dodostatic.net/image/r:233x233/0198bf57bc517218ab93c762f4b0193e.avif",
                    price: "500",
                    description: "Описание",
                    items: [{ price: 550 }],
                  },
                ]}
                categoryId={1}
              />
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
