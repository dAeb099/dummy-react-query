export const getProductsFn = async () => {
  const request = await fetch("https://dummyjson.com/products");
  if (!request?.ok)
    throw new Error("error occured while trying to get your freaking products");
  7;
  const data = await request?.json();
  return data;
};

export const deleteProductFn = async (id) => {
  const request = await fetch(`https://dummyjson.com/products/${id}`, {
    method: "DELETE",
  });

  if (!request?.ok)
    throw new Error("error occured while deleting freaking product");
};
