import { getAssetPath } from '../../utils/assets';

export default function FeaturedEvent() {
  return (
    <section className="bg-primary border-t border-blue-edge">
      <div className="section-container grid gap-8 md:grid-cols-2 md:items-center md:gap-14">
        <img src={getAssetPath('images/post can féminine.png')}
          alt="Affiche de la première CAN féminine de futsal à Drancy, du 25 au 31 août 2025"
          width={800} height={1000} loading="lazy" decoding="async"
          className="w-full max-w-[25rem] rounded-lg" />

        <div>
          <h2 className="text-fluid-h2">La première CAN féminine de futsal</h2>
          <p className="mt-4 max-w-md text-sm md:text-base text-gray-200">
            Le club a organisé ce tournoi au gymnase Joliot-Curie pour des équipes de cinq joueuses.
          </p>
          <p className="mt-3 text-sm text-gray-300">Du 25 au 31 août 2025</p>
        </div>
      </div>
    </section>
  );
}
