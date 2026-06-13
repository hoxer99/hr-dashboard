import sidebarItems from "../../data/sidebarItems";

function Sidebar() {
  return (
    <div className="w-20 min-h-screen bg-blue-900 text-white pt-24">

      <div className="flex flex-col items-center gap-12 text-3xl">
        {sidebarItems.map((item) => {
          const Icon = item.icon;

          return (
            <Icon
              key={item.id}
              className="cursor-pointer hover:text-blue-300"
            />
          );
        })}
      </div>

    </div>
  );
}

export default Sidebar;