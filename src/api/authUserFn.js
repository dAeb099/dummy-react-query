const authUserFn = async (credentials) => {
  const request = await fetch("https://dummyjson.com/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  if (!request?.ok) {
    if (request?.status === 400) {
      throw new Error("Invalid credentials")
    }
  };

  const data = await request?.json();
  return data;
};

export default authUserFn;
