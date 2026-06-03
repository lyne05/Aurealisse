export const formatRupiah = (number: number) => {
  return "Rp" + new Intl.NumberFormat("id-ID").format(number);
};
