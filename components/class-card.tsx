import Card from "./card";
import Button from "./button";
import Spark from "./spark";
import Badge from "./badge";

export type ClassEntry = {
  id: string;
  topic: string;
  level: string;
  starts_at: string;
  meet_link: string;
};

// shortcut: times shown in WIB for the Indonesian audience; switch to the viewer's zone if learners join from elsewhere.
const tz = { timeZone: "Asia/Jakarta" } as const;
const date = new Intl.DateTimeFormat("en-GB", { ...tz, weekday: "short", day: "numeric", month: "short" });
const time = new Intl.DateTimeFormat("en-GB", { ...tz, hour: "2-digit", minute: "2-digit" });

export default function ClassCard({ c }: { c: ClassEntry }) {
  const at = new Date(c.starts_at);
  return (
    <Card texture className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <div className="digital-clock pebble-alt flex flex-col items-center px-4 py-2 text-center">
          <span className="text-[0.65rem] font-bold uppercase tracking-widest opacity-80">Galaxy Time</span>
          <span className="text-xl font-bold tabular-nums">{time.format(at)} WIB</span>
          <span className="text-xs opacity-80">{date.format(at)}</span>
        </div>
        <div className="text-center sm:text-left">
          <h3 className="text-groovy text-2xl">{c.topic}</h3>
          <Badge spark={false} className="mt-2">{c.level}</Badge>
        </div>
      </div>
      <Button variant="primary" href={c.meet_link} className="shrink-0 animate-spark-pulse">
        <Spark size={16} />
        Join via GMeet
      </Button>
    </Card>
  );
}
