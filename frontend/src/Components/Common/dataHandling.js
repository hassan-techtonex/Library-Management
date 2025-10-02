export const getData = async (url) => {
  const res = await fetch(`http://localhost:5000/api${url}`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch categories");

  return res.json();
};
