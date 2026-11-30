export default function TextCard() {
  return (
    <div className="bg-base-100 border border-base-content/25 rounded-xl flex flex-col gap-3 px-5 py-7">
      <p>
        KTANE is a cooperative bomb-defusal party game built around a custom
        Arduino-powered physical device. It is an original project inspired by
        the genre of puzzle communication games.
      </p>
      <p>
        Two players take on distinct roles: the Operator, who sits in front of
        the physical bomb device, and the Expert, who holds the manual on a
        separate screen. They must communicate verbally to defuse the bomb
        before the timer expires.
      </p>
    </div>
  );
}
