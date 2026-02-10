import { useEffect, useState } from "react";
import MenuCard from "../components/MenuCard";

export default function MenuPage() {
  const [menus, setMenus] = useState([]);
  const [currentBrand, setCurrentBrand] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://apisupermenu.mmm2007.net/api/menu", {
      headers: { "X-Brand-Domain": window.location.hostname },
    })
      .then(res => res.json())
      .then(data => {
        setMenus(data.menus)
        setCurrentBrand(data.brand);
        setLoading(false);
      })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);
  useEffect(() => {
    if (!currentBrand) return;

    document.title = currentBrand.name;

    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }

    link.href = `https://apisupermenu.mmm2007.net${currentBrand.logoUrl}`;
  }, [currentBrand]);

  if (loading) {
    return (
      <div className="w-screen h-screen bg-white flex items-center justify-center text-xl">
        <span className="loading loading-spinner text-black loading-xl"></span>
      </div>
    );
  }

  return (
    <div className="w-screen min-h-screen bg-neutral-100">
      <div className="flex flex-col">
        {menus.map(menu => (
          <MenuCard key={menu.id} menu={menu} />
        ))}
      </div>
    </div>
  );
}
