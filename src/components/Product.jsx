/* eslint-disable prettier/prettier */
import { Typography } from "neetoui";

const Product = () => (
  <div className="px-6 pb-6">
    <div>
      <Typography className="py-2 text-4xl" style="h1" weight="semibold">
        Infinix INBOOK
      </Typography>
      <hr className="border-2 border-black" />
    </div>
    <div className="mt-6 flex gap-4">
      <div className="w-2/5">
        <img
          alt="Product"
          className="h-64 w-10/12"
          src="https://ik.imagekit.io/d9mvewbju/SmileCart/thumbnail_61_7PaLfb.jpg"
        />
      </div>
      <div className="w-3/5 space-y-4">
        <Typography textTransform="none">
          Infinix Inbook X1 Ci3 10th 8GB 256GB 14 Win10 Grey - 1 Year Warranty.
        </Typography>
        <Typography textTransform="none">MRP: $395.97</Typography>
        <Typography className="semibold" textTransform="none">
          Offer price: $374.43
        </Typography>
        <Typography
          className="text-green-600"
          textTransform="none"
          weight="semibold"
        >
          6% off
        </Typography>
      </div>
    </div>
  </div>
);

export default Product;
