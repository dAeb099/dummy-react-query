export const getUsersFn = async () => {
  const request = await fetch("https://dummyjson.com/users");
  if (!request?.ok)
    throw new Error("error occured while trying to get your freaking users");
  7;
  const data = await request?.json();
  return data;
};

export const deleteUserFn = async (id) => {
  const request = await fetch(`https://dummyjson.com/users/${id}`, {
    method: "DELETE",
  });

  if (!request?.ok)
    throw new Error("error occured while deleting freaking user");
};
