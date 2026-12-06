import Table from "../../../common/Table";
import TableHead from "../../../common/Table/elements/TableHead";
import TableCell from "../../../common/Table/elements/TableCell";
import TableBody from "../../../common/Table/elements/TableBody";
import TableRow from "../../../common/Table/elements/TableRow";
import { BsShop } from "react-icons/bs";
import { Link } from "react-router";
import ManageProductDropdown from "../../../common/ManageProductDropdown";
import TableToolbar from "../../../common/Table/elements/TableToolbar";
import { locateImagePath } from "../../../../../../lib/helpers";
import { BiPlus } from "react-icons/bi";
import { useState } from "react";
import ProductDrawer from "../../../common/ProductDrawer";
import { useProducts } from "../../../../../../lib/Hooks/useProducts";
import { formatPrice, getDisplayPrice } from "../../../../../../lib/helpers/price";
import { FaUsers } from "react-icons/fa6";
import Tooltip from "../../../common/Tooltip/Tooltip";

const ModeratorProductsTable = () => {
  const [isDrawerShow, setIsDrawerShow] = useState(false);
  const toggleDrawer = () => setIsDrawerShow((prev) => !prev);

  const { products, pagination, page, setPage, isLoading, error, fetchProducts } =
    useProducts();

  return (
    <>
      <Table>
        <TableToolbar useFlexBetween>
          <div>
            <h2 className="font-black text-lg text-zinc-800">تمامی محصولات</h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleDrawer}
              className="px-3 hover:opacity-90 flex items-center h-10 rounded-md bg-blue-500 text-white"
            >
              <BiPlus />
              <span>ایجاد محصول</span>
            </button>
          </div>
        </TableToolbar>
        <TableHead>
          <TableRow>
            <TableCell>شناسه</TableCell>
            <TableCell> محصول</TableCell>
            {/* <TableCell>فروشگاه</TableCell> */}
            <TableCell>قیمت</TableCell>
            {/* <TableCell>وضعیت</TableCell> */}
            {/* <TableCell>مدیریت</TableCell> */}
          </TableRow>
        </TableHead>
        <TableBody className={"text-zinc-600 *:h-16! font-medium text-xs!"}>
          {isLoading && (
            <TableRow>
              <TableCell colSpan={3} className="text-center text-zinc-500">
                درحال بارگذاری...
              </TableCell>
            </TableRow>
          )}

          {!isLoading && error && (
            <TableRow>
              <TableCell colSpan={3} className="text-center text-red-500">
                {error.message || "خطا در بارگذاری محصولات"}
              </TableCell>
            </TableRow>
          )}

          {!isLoading && !error && products?.length === 0 && (
            <TableRow>
              <TableCell colSpan={3} className="text-center text-zinc-500">
                محصولی ثبت نشده.
              </TableCell>
            </TableRow>
          )}

          {!isLoading && !error && products?.length > 0 && products.map((product) => {
            const { price, hasMultipleSellers } = getDisplayPrice(product.sellers);

            return (
              <TableRow key={product._id}>
                <TableCell>{product.shortIdentifier}</TableCell>
                <TableCell className="flex items-center gap-4 text-xs font-medium">
                  {/* <img
                  src={locateImagePath("product-1.jpg")}
                  className="size-10"
                alt=""
              /> */}
                  <span className="line-clamp-1">
                    {product.name}
                  </span>
                </TableCell>
                <TableCell>
                  {
                    hasMultipleSellers && (
                      <Tooltip content={"این محصول بیش از یک فروشنده دارد"} side={"right"}>
                        <span className="flex items-center gap-1 text-xs text-zinc-500">
                          <FaUsers className="text-green-500 cursor-pointer text-xl" />
                        </span>
                      </Tooltip>
                    )
                  }
                  <span className="font-bold">
                    {formatPrice(price)}
                  </span>
                  <span className="text-sm px-1 text-zinc-600">تومان</span>
                </TableCell>
              </TableRow>
            )
          })}

          {/* <TableRow>
            <TableCell>
              <Link
                to="/moderator/seller/shopName"
                className="flex min-w-max underline underline-offset-2 text-blue-500  gap-1 items-center"
              >
                <BsShop />
                <span>شاپینو</span>
              </Link>
            </TableCell>

            <TableCell className="flex items-center gap-2">
              <p className="size-2  bg-green-500 rounded-xs"></p>

              <span>منتشر شده</span>
            </TableCell>
            <TableCell><ManageProductDropdown /></TableCell>
          </TableRow> */}
        </TableBody>
      </Table>

      {
        pagination && pagination.totalPages >1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          <button className="px-3 py-1 rounded-md primary-border text-sm
          disabled:opacity-40" 
          disabled={page <= 1}
          onClick={() => setPage((prev) => prev - 1)}
          >قبلی</button>

          <span className="text-sm text-zinc-500">
          صفحه {page} از {pagination.totalPages}
          </span>

          <button className="px-3 py-1 rounded-md primary-border text-sm
          disabled:opacity-40" 
          disabled={page >= pagination.totalPages}
          onClick={() => setPage((prev) => prev + 1)}
          >بعدی</button>
        </div>
      )}

      {isDrawerShow && (
        <ProductDrawer isOpen={isDrawerShow} onToggle={toggleDrawer} onProductCreated={fetchProducts} />
      )}
    </>
  );
};

export default ModeratorProductsTable;
