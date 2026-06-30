function Icon({ id, width = 24, height = 24, className = "" }) {
  return (
    <svg className={className} width={width} height={height} aria-hidden="true">
      <use href={`/icons/sprite.svg#${id}`} />
    </svg>
  );
}

export default Icon;
