const USD_TO_INR = 83; // approx. USD to INR

export const convertUsdToInr = (usdPrice: number) => Math.round(usdPrice * USD_TO_INR);

export const formatInr = (amountInRupees: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amountInRupees);

export const formatUsdToInr = (usdPrice: number) => formatInr(convertUsdToInr(usdPrice));


