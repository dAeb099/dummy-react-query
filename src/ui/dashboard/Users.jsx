import { useMutation, useQuery } from "@tanstack/react-query";
import React from "react";
import { getUsersFn, deleteUserFn } from "../../api/forUsersFn";
import { toast } from "react-toastify";

const Users = () => {
  const { isPending, isError, error, isSuccess, data } = useQuery({
    queryKey: ["users"],
    queryFn: getUsersFn,
  });
  const { mutate: deleteUser } = useMutation({
    mutationKey: ["users"],
    mutationFn: deleteUserFn,
    onSuccess: () => {
      toast.success("successfully deleted this user");
    },
    onError: (error) => {
      toast.error(`error occured while deleting the user: ${error}`);
    },
  });

  console.log(data);

  if (isPending) return <h1 className="text-4xl">Loading...</h1>;
  if (isError) return <h1>Error occured while fetching users: {error}</h1>;
  if (isSuccess)
    return (
      <div className="px-5 py-3">
        <h1 className="text-3xl font-bold">Users</h1>
        {data?.users?.map((user) => (
          <div
            key={user?.id}
            className="flex items-center justify-between border px-5 py-2 my-2 rounded-xl"
          >
            <div className="flex items-center justify-center gap-5">
              <img src={user?.image} alt={user?.firstName} width={"50px"} />
              <h4 className="underline">ID: {user?.id}</h4>
              <h3 className="font-bold text-xl">
                {user?.firstName} {user?.lastName}
              </h3>
            </div>
            <h3 className="underline">{user?.gender}</h3>
            <h3 className="font-bold underline">{user?.email}</h3>
            <h3 className="font-bold text-gray-500">{user?.phone}</h3>
            <button
              onClick={() => {
                if (
                  window.confirm("are you sure you want to delete this user")
                ) {
                  deleteUser(user?.id);
                }
              }}
              className="px-5 py-2 bg-red-300 border rounded-xl"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    );
};

export default Users;
