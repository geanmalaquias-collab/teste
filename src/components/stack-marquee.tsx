import type { ReactNode } from "react";
import {
  siGoogleappsscript,
  siGooglechat,
  siGooglegemini,
  siHubspot,
  siLooker,
  siMake,
  siMetabase,
  siN8n,
} from "simple-icons";
import { BarChart3, Database, Handshake, Link2, Workflow } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";

type Icon = { path: string; hex: string };

// A brand mark from simple-icons, in its brand colour unless one is given for the dark page
const Mark = ({ icon, color }: { icon: Icon; color?: string }) => (
  <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden>
    <path d={icon.path} fill={color ?? `#${icon.hex}`} />
  </svg>
);

const File = ({ src, rounded }: { src: string; rounded?: boolean }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" aria-hidden className={rounded ? "h-7 w-7 rounded-md" : "h-7 w-auto"} />
);

// Tools with no brand mark available get a neutral icon rather than an imitation of their logo
const Generic = ({ children }: { children: ReactNode }) => (
  <span className="flex h-7 w-7 items-center justify-center text-primary">{children}</span>
);

const ROW_ONE: { name: string; logo: ReactNode }[] = [
  { name: "HubSpot", logo: <Mark icon={siHubspot} /> },
  { name: "Salesforce", logo: <File src="/logos/salesforce.svg" /> },
  { name: "Pipedrive", logo: <Generic><Handshake className="h-6 w-6" /></Generic> },
  { name: "n8n", logo: <Mark icon={siN8n} /> },
  { name: "Make", logo: <Mark icon={siMake} color="#ffffff" /> },
  { name: "Google Apps Script", logo: <Mark icon={siGoogleappsscript} /> },
  { name: "Groq", logo: <File src="/logos/groq.svg" rounded /> },
  { name: "Gemini", logo: <Mark icon={siGooglegemini} /> },
  { name: "ChatGPT", logo: <File src="/logos/openai.svg" /> },
];

const ROW_TWO: { name: string; logo: ReactNode }[] = [
  { name: "Metabase", logo: <Mark icon={siMetabase} /> },
  { name: "Power BI", logo: <Generic><BarChart3 className="h-6 w-6" /></Generic> },
  { name: "Looker Studio", logo: <Mark icon={siLooker} /> },
  { name: "SQL", logo: <Generic><Database className="h-6 w-6" /></Generic> },
  { name: "Google Chat", logo: <Mark icon={siGooglechat} /> },
  { name: "UTM Tracking", logo: <Generic><Link2 className="h-6 w-6" /></Generic> },
  { name: "BPMN", logo: <Generic><Workflow className="h-6 w-6" /></Generic> },
];

const Row = ({ items }: { items: { name: string; logo: ReactNode }[] }) => (
  <>
    {items.map((item) => (
      <div key={item.name} className="mx-8 flex w-fit items-center gap-3 whitespace-nowrap">
        {item.logo}
        <span className="text-lg font-semibold text-foreground/90">{item.name}</span>
      </div>
    ))}
  </>
);

// Fades the strip out at both edges so logos slide in and out instead of being cut
const FADE = "[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]";

export function StackMarquee() {
  const names = [...ROW_ONE, ...ROW_TWO].map((item) => item.name).join(", ");

  return (
    <div>
      <p className="sr-only">{names}</p>
      <div aria-hidden>
        <Marquee className={`mt-0 sm:mt-0 ${FADE}`} speed={40} pauseOnHover>
          <Row items={ROW_ONE} />
        </Marquee>
        <Marquee className={`mt-0 sm:mt-0 ${FADE}`} speed={34} direction="right" pauseOnHover>
          <Row items={ROW_TWO} />
        </Marquee>
      </div>
    </div>
  );
}
