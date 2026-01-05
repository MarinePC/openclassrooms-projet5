import Image from "next/image";
import { restaurants } from "@/data/restaurants.json";
import { notFound } from "next/navigation";
import RestaurantHeader from "@/components/RestaurantHeader/RestaurantHeader";
import MenuItem from "@/components/MenuItem/MenuItem";
import "../../globals.css";
import "../../styles.css";




async function getRestaurants() {
  return restaurants;
}

export default async function RestaurantPage({ params }) {
  const { slug } = params;

  const allRestaurants = await getRestaurants();
  const restaurant = allRestaurants.find((r) => r.slug === slug);

  if (!restaurant) { notFound(); }

  const { name, image, menu } = restaurant;

  return (
    <>
      <div className="heroImage">
        <Image src={image} alt={name} fill className="image" sizes="100vw" priority />
      </div>

      <main className="mainWrapper">
        <div className="contentWrapper">
          <RestaurantHeader name={name} />

          <section className="menu">
            <div>
              <h2 className="sectionTitle">Entrées</h2>
              {menu["entrées"].map((item, index) => (
                <MenuItem key={item.nom} item={item} index={index} />
              ))}
            </div>

            <div>
              <h2 className="sectionTitle">Plats</h2>
              {menu.plats.map((item, index) => (
                <MenuItem key={item.nom} item={item} index={index} />
              ))}
            </div>

            <div>
              <h2 className="sectionTitle">Desserts</h2>
              {menu.desserts.map((item, index) => (
                <MenuItem key={item.nom} item={item} index={index} />
              ))}
            </div>
          </section>

          <button className="orderButton">Commander</button>
        </div>
      </main>
    </>
  );
}