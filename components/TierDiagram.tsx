import { ArrowDown } from 'lucide-react';
import diagram from '@/lib/academia.json';

type Box = { name: string; note?: string; code?: string };
type Trip = { sent: string; back: string };
type Call = { client: Box; out: Trip; server: Box; in?: Trip; data?: Box };

const calls = diagram.calls as Call[];

function Node({ box, tier, kind }: { box: Box; tier: string; kind: 'client' | 'server' | 'data' }) {
  return (
    <div className={`tier-node is-${kind}`}>
      <div className="tier-where">{tier}</div>
      <div className="tier-name">{box.name}</div>
      {box.code ? <code className="tier-code">{box.code}</code> : null}
      {box.note ? <div className="tier-note">{box.note}</div> : null}
    </div>
  );
}

function Arrow({ trip }: { trip: Trip }) {
  return (
    <div className="tier-arrow">
      <div className="tier-sent">
        <span className="sr-only">Sends: </span>
        {trip.sent}
      </div>
      <div className="tier-line" aria-hidden="true">
        <ArrowDown />
      </div>
      <div className="tier-back">
        <span>Comes back:</span> {trip.back}
      </div>
    </div>
  );
}

/** One row a call, one arrow a hop. Three columns on a laptop; on a phone each call reads downwards. */
export function TierDiagram() {
  const [client, server, data] = diagram.tiers;
  return (
    <figure className="tiers">
      <div className="tiers-heads">
        {diagram.tiers.map((t) => (
          <div key={t.id} className={`tiers-head is-${t.id}`}>
            <div className="tiers-tier">{t.tier}</div>
            <div className="tiers-name">{t.name}</div>
            <p>{t.note}</p>
          </div>
        ))}
      </div>
      <ol className="tiers-calls">
        {calls.map((c) => (
          <li key={c.client.name} className="tier-call">
            <Node box={c.client} tier={client.tier} kind="client" />
            <Arrow trip={c.out} />
            <Node box={c.server} tier={server.tier} kind="server" />
            {c.in && c.data ? (
              <>
                <Arrow trip={c.in} />
                <Node box={c.data} tier={data.tier} kind="data" />
              </>
            ) : (
              <div className="tier-gap is-data" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
      <figcaption>
        {diagram.tradeoff.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </figcaption>
    </figure>
  );
}
