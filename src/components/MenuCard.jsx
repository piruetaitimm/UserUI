export default function MenuCard({ menu }) {
  const handleClick = () => {
    // 🔗 External link มาก่อนเสมอ
    if (menu.externalUrl) {
      window.open(menu.externalUrl, "_blank", "noopener,noreferrer");
      return;
    }

    // 📂 Scroll ไป category
    if (menu.category) {
      const el = document.getElementById(menu.category);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      id={menu.id} // ใส่ id ของตัวเอง
      className="overflow-hidden shadow bg-white cursor-pointer"
      onClick={handleClick}
    >
      <img
        src={`https://apisupermenu.mmm2007.net${menu.imageUrl}`}
        alt="menu"
        className="w-full object-contain"
      />
    </div>
  );
}
