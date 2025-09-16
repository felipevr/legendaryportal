import CountryCard from '../CountryCard';

export default function CountryCardExample() {
  return (
    <div className="p-6 grid gap-4 grid-cols-2 md:grid-cols-4">
      <CountryCard country="brasil" count="10.128" flag="🇧🇷" />
      <CountryCard country="guatemala" count="12.796" flag="🇬🇹" />
      <CountryCard country="eua" count="7.225" flag="🇺🇸" />
      <CountryCard country="méxico" count="6.745" flag="🇲🇽" />
    </div>
  );
}