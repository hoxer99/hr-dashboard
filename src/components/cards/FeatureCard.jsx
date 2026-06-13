function FeatureCard({ title, icon: Icon }) {
  return (
    <div
      className="
        w-44 h-44
        bg-white
        border border-gray-100
        shadow-sm
        flex flex-col
        items-center
        pt-8
      "
    >
      <div
        className="
          w-20 h-20
          rounded-full
          bg-violet-400
          flex
          items-center
          justify-center
          shadow-sm
        "
      >
        {Icon && (
          <Icon className="text-white text-3xl" />
        )}
      </div>

      <h3 className="mt-8 text-base font-medium text-center">
        {title}
      </h3>
    </div>
  );
}

export default FeatureCard;