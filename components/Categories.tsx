export default function Categories() {
  const items = [
    "Fashion Avenue",
    "Food Court",
    "Entertainment",
    "Luxury Stores",
    "Cinema",
    "Events",
  ];

  return (
    <div className="bg-black text-white py-4 overflow-x-auto">
      <div className="flex gap-10 px-6 whitespace-nowrap text-sm tracking-wide">
        {items.map((item, index) => (
          <span key={index} className="cursor-pointer hover:underline">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}