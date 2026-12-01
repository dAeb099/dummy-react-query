import { useMutation, useQuery } from "@tanstack/react-query";
import React from "react";
import { deleteProductFn, getProductsFn } from "../../api/forProductsFn";
import { toast } from "react-toastify";

const Products = () => {
  const { isPending, isError, error, isSuccess, data } = useQuery({
    queryKey: ["products"],
    queryFn: getProductsFn,
  });
  const { mutate: deleteProduct } = useMutation({
    mutationKey: ["prodcuts"],
    mutationFn: deleteProductFn,
    onSuccess: () => {
      toast.success("successfully deleted this product")
    },
    onError: (error) => {
      toast.error(`error occured while deleting the product: ${error}`)
    }
  });

  console.log(data);

  if (isPending) return <h1 className="text-4xl">Loading...</h1>;
  if (isError) return <h1>Error occured while fetching products: {error}</h1>;
  if (isSuccess)
    return (
      <div className="px-5 py-3">
        <h1 className="text-3xl font-bold">Products</h1>
        {data.products?.map((item) => (
          <div
            key={item?.id}
            className="flex items-center justify-between border rounded-xl my-2 px-2"
          >
            <div className="flex items-center gap-2">
              {item.images?.map((image) => (
                <img key={image} src={image} alt={item?.title} width={"50px"} />
              ))}
              <h3 className="text-xl">{item?.title}</h3>
            </div>
            <h3 className="font-bold">{item?.category}</h3>
            <h3 className="font-bold text-blue-900">
              {item?.availabilityStatus}
            </h3>
            <h3 className="font-bold underline">{item?.stock} pcs</h3>
            <h3 className="font-bold text-green-600 underline">
              {item?.price}$
            </h3>
            <button
            onClick={() => {
              if (window.confirm("are you sure you want to delete this thing")) {
                deleteProduct(item?.id)
              }
            }} className="px-5 py-1 bg-red-300 border rounded-xl">
              Delete
            </button>
          </div>
        ))}
      </div>
    );
};

export default Products;
