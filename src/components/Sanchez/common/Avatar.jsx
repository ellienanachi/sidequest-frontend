function Avatar({ name, large }) {
  const letters = name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

  return (
    <span
      className={
        large
          ? "grid size-12 shrink-0 place-items-center rounded-full bg-[#c8b48a] text-lg text-[#1e3b2f]"
          : "grid size-10 shrink-0 place-items-center rounded-full bg-[#c8b48a] text-[#1e3b2f]"
      }
    >
      {letters}
    </span>
  );
}

export default Avatar;
