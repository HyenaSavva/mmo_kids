export const formatDate = (isoString: string): string => {
  const date = new Date(isoString);
  const z = (n: number) => n.toString().padStart(2, "0");

  return (
    `${z(date.getHours())}:${z(date.getMinutes())} ` +
    `${z(date.getDate())}.${z(date.getMonth() + 1)}.${date.getFullYear()}`
  );
};
