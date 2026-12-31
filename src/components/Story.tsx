import { invite } from "@/lib/invite";

/** Stays put over the night-fall and appears line by line once the walk-in is complete. */
export function Story({ told }: { told: boolean }) {
  return (
    <div className="story" data-told={told}>
      <p className="bismillah" lang="ar" dir="rtl">
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </p>
      <p className="story-lead">
        With the blessings of Allah, our families invite you to join us at the walima of
      </p>
      <div className="couple-names">
        <div>
          <h2>{invite.groom.name}</h2>
          <p>son of {invite.groom.father}</p>
        </div>
        <span className="ampersand" aria-label="and">
          &amp;
        </span>
        <div>
          <h2>{invite.bride.fullName}</h2>
          <p>daughter of {invite.bride.father}</p>
        </div>
      </div>
      <figure className="ayah">
        <p lang="ar" dir="rtl">
          وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
        </p>
        <blockquote>And He placed between you affection and mercy.</blockquote>
        <figcaption>Surah Ar-Rum, 30:21</figcaption>
      </figure>
    </div>
  );
}
