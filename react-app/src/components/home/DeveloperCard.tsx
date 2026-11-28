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

const STACK = ["React", "React Native", "TypeScript", "Tailwind"];

// Card "terminale" con i dati rapidi in formato JSON; i conteggi sono calcolati dai dati reali
export default function DeveloperCard({
  className = "",
}: {
  className?: string;
}) {
  const { lang } = usePreferences();
  return (
    <Window title="~/alberto/developer.json" className={className}>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6">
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
        <Tok c="key">"stack"</Tok>
        <Tok c="punct">: [</Tok>
        {STACK.map((s, i) => (
          <span key={s}>
            <Tok c="str">{`"${s}"`}</Tok>
            {i < STACK.length - 1 && <Tok c="punct">, </Tok>}
          </span>
        ))}
        <Tok c="punct">{"],\n"}</Tok>
        {"  "}
        <Tok c="key">"counts"</Tok>
        <Tok c="punct">{": { "}</Tok>
        <Tok c="key">"skills"</Tok>
        <Tok c="punct">: </Tok>
        <Tok c="num">{String(skills.length)}</Tok>
        <Tok c="punct">, </Tok>
        <Tok c="key">"experiences"</Tok>
        <Tok c="punct">: </Tok>
        <Tok c="num">{String(experiences[lang].length)}</Tok>
        <Tok c="punct">, </Tok>
        <Tok c="key">"projects"</Tok>
        <Tok c="punct">: </Tok>
        <Tok c="num">{String(projects.length)}</Tok>
        <Tok c="punct">{" }\n"}</Tok>
        <Tok c="punct">{"}"}</Tok>
        <span className="caret ml-1 inline-block h-4 w-2 translate-y-0.5 bg-accent" />
      </pre>
    </Window>
  );
}
