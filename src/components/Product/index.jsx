import { useEffect, useState } from "react";

import productsApi from "apis/product";
import AddToCart from "components/commons/AddToCart";
import useSelectedQuantity from "components/hooks/useSelectedQuantity";
import { Typography, Button } from "neetoui";
import { append, isNotNil } from "ramda";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import routes from "routes";

import Carousel from "./Carousel";

import { Header, PageNotFound, PageLoader } from "../commons";

const Product = () => {
  const [product, setProduct] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const { slug } = useParams();
  const { selectedQuantity, setSelectedQuantity } = useSelectedQuantity(slug);
  const { t } = useTranslation();

  const fetchProduct = async () => {
    try {
      const product = await productsApi.show(slug);
      setProduct(product);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  if (isError) return <PageNotFound />;

  if (isLoading) return <PageLoader />;

  const {
    name,
    description,
    imageUrls,
    imageUrl,
    mrp,
    offerPrice,
    availableQuantity,
  } = product;
  const totalDiscount = mrp - offerPrice;
  const discountPercentage = ((totalDiscount / mrp) * 100).toFixed(1);

  return (
    <>
      <Helmet>
        <title>{t("pageTitle", { title: name })}</title>
      </Helmet>
      <div className="px-6 pb-6">
        <Header title={name} />
        <div className="mt-16 flex gap-4">
          <div className="w-2/5">
            <div className="flex justify-center gap-16">
              {isNotNil(imageUrls) ? (
                <Carousel
                  imageUrls={append(imageUrl, imageUrls)}
                  title={name}
                />
              ) : (
                <img alt={name} className="w-48" src={imageUrl} />
              )}
            </div>
          </div>
          <div className="w-3/5 space-y-4">
            <Typography>{description}</Typography>
            <Typography>MRP: {mrp}</Typography>
            <Typography className="font-semibold">
              Offer price: {offerPrice}
            </Typography>
            <Typography className="font-semibold text-green-600">
              {discountPercentage}% off
            </Typography>
            <div className="flex space-x-10">
              <AddToCart {...{ availableQuantity, slug }} />
              <Button
                className="bg-neutral-800 hover:bg-neutral-950"
                label="Buy now"
                size="large"
                to={routes.checkout}
                onClick={() => setSelectedQuantity(selectedQuantity || 1)}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Product;
