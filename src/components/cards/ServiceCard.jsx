function ServiceCard({
  title,
  color,
  icon: Icon,
}) {
  return (
    <div
      className={`
        w-72 h-44
        ${color}
        rounded-xl
        relative
        overflow-hidden
        shadow-sm
      `}
    >
      {/* Decorative Shapes */}
      <div className="absolute -top-10 -left-8 w-40 h-40 bg-white/10 rounded-full"></div>

      <div className="absolute -bottom-12 right-0 w-40 h-40 bg-white/10 rounded-full"></div>

      {/* Icon Circle */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg">

        {Icon && (
          <Icon className="text-gray-400 text-4xl" />
        )}

      </div>

      {/* Title */}
      <h3 className="absolute bottom-5 left-5 text-white text-xl font-semibold">
        {title}
      </h3>

      {/* Counter */}
      <span className="absolute bottom-5 right-8 text-white text-xl">
        14
      </span>

      {/* Notification */}
      <span className="absolute bottom-6 right-4 text-red-400 text-sm">
        🔔
      </span>
    </div>
  );
}

export default ServiceCard;