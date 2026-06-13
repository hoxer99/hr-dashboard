import {
  FiSettings,
  FiShare2,
  FiPlusCircle,
  FiImage,
  FiBell,
  FiUser,
  FiSearch,
} from "react-icons/fi";

function Navbar() {
  return (
    <div className="h-20 border-b flex items-center justify-between px-8">

      <div className="flex items-center gap-2">
        <span className="font-bold text-3xl">
          HR
        </span>

        <span className="bg-blue-900 text-white text-xs px-2 py-1 rounded font-bold">
          Acme
        </span>
      </div>

      <div className="relative">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

        <input
          type="text"
          placeholder="Search"
          className="border rounded px-10 py-2 w-[480px]"
        />
      </div>

      <div className="flex items-center gap-5">
        <span className="text-sm">
          Admin Panel
        </span>

        <FiSettings className="cursor-pointer text-xl" />
        <FiShare2 className="cursor-pointer text-xl" />
        <FiPlusCircle className="cursor-pointer text-xl" />
        <FiImage className="cursor-pointer text-xl" />
        <FiBell className="cursor-pointer text-xl" />
        <FiUser className="cursor-pointer text-xl" />
      </div>

    </div>
  );
}

export default Navbar;