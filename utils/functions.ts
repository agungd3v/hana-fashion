export const parseRupiah = ({amount, decimal, prefix}: {amount: number, decimal?: boolean, prefix?: boolean}) => {
  const parse = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: decimal ? 2 : 0
  }).format(amount).replace(/^(\D+)/, '');

  return prefix ? `Rp${parse}` : parse;
}
