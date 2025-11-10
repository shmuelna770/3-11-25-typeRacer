import type { Record } from "../utils/storage";

type props = {
  records: Record[];
};
export default function Highscore({ records }: props) {
  if (records.length === 0) return <p>no recotds yet</p>;
  const topRecords = [...records];
  return (
    <div className="highscore">
      {records.length > 0 && (
        <>
          <p>high score</p>
          <ul>
            {topRecords.map((r, i) => (
              <li key={i}>
                {i + 1} ___ {r.time.toFixed(1)}s ___ {r.wps.toFixed(1)}WPS
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
