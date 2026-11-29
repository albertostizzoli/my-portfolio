import type { ReactNode } from "react";
import { experiences } from "../../data/experiences";
import { projects } from "../../data/projects";
import { skills } from "../../data/skills";
import { usePreferences } from "../../context/preferences";
import Window from "../ui/Window";

type TokenKind = "key" | "str" | "num" | "punct";

const TOKEN_COLOR: Record<TokenKind, string> = {
  key: "text-tok-key",
  str: "text-accent",
  num: "text-tok-num",
  punct: "text-muted",
};

function Tok({ children, c }: { children: string; c: TokenKind }) {
  return <span className={TOKEN_COLOR[c]}>{children}</span>;
}

// Layout adattivo in base alla larghezza della card (container query, non dello schermo):
// con spazio sufficiente array e oggetto stanno su una riga, altrimenti vanno a capo.
// 38rem = lunghezza della riga più lunga (~70 caratteri in monospazio) + il padding del <pre>.
// Le classi sono scritte per esteso perché Tailwind non legge nomi di classe composti dinamicamente.
function Wide({ children }: { children: ReactNode }) {
  return <span className="hidden @[38rem]:inline">{children}</span>;
}
function Narrow({ children }: { children: ReactNode }) {
  return <span className="@[38rem]:hidden">{children}</span>;
}

const STACK = [
  "React",
  "React Native",
  "TypeScript",
  "Tailwind",
  "Git",
  "macOS",
];

// Card "terminale" con i dati rapidi in formato JSON; i conteggi sono calcolati dai dati reali
export default function DeveloperCard({
  className = "",
}: {
  className?: string;
}) {
  const { lang } = usePreferences();
  return (
    <Window title="~/alberto/developer.json" className={className}>
      <div className="@container">
        <pre className="whitespace-pre-wrap wrap-break-word p-5 font-mono text-[13px] leading-6">
          <span className="text-muted">$ cat developer.json{"\n"}</span>
          <Tok c="punct">{"{\n"}</Tok>
          {"  "}
          <Tok c="key">"name"</Tok>
          <Tok c="punct">: </Tok>
          <Tok c="str">"Alberto Stizzoli"</Tok>
          <Tok c="punct">{",\n"}</Tok>
          {"  "}
          <Tok c="key">"role"</Tok>
          <Tok c="punct">: </Tok>
          <Tok c="str">"Web Developer"</Tok>
          <Tok c="punct">{",\n"}</Tok>
          {"  "}
          <Tok c="key">"actual_stack"</Tok>
          <Tok c="punct">: [</Tok>
          <Narrow>{"\n    "}</Narrow>
          {STACK.map((s, i) => (
            <span key={s}>
              <Tok c="str">{`"${s}"`}</Tok>
              {i < STACK.length - 1 && (
                <>
                  <Tok c="punct">,</Tok>
                  <Wide> </Wide>
                  <Narrow>{"\n    "}</Narrow>
                </>
              )}
            </span>
          ))}
          <Narrow>{"\n  "}</Narrow>
          <Tok c="punct">{"],\n"}</Tok>
          {"  "}
          <Tok c="key">"counts"</Tok>
          <Tok c="punct">{": {"}</Tok>
          <Wide> </Wide>
          <Narrow>{"\n    "}</Narrow>
          <Tok c="key">"skills"</Tok>
          <Tok c="punct">: </Tok>
          <Tok c="num">{String(skills.length)}</Tok>
          <Tok c="punct">,</Tok>
          <Wide> </Wide>
          <Narrow>{"\n    "}</Narrow>
          <Tok c="key">"experiences"</Tok>
          <Tok c="punct">: </Tok>
          <Tok c="num">{String(experiences[lang].length)}</Tok>
          <Tok c="punct">,</Tok>
          <Wide> </Wide>
          <Narrow>{"\n    "}</Narrow>
          <Tok c="key">"projects"</Tok>
          <Tok c="punct">: </Tok>
          <Tok c="num">{String(projects.length)}</Tok>
          <Wide> </Wide>
          <Narrow>{"\n  "}</Narrow>
          <Tok c="punct">{"}\n"}</Tok>
          <Tok c="punct">{"}"}</Tok>
          <span className="caret ml-1 inline-block h-4 w-2 translate-y-0.5 bg-accent" />
        </pre>
      </div>
    </Window>
  );
}
