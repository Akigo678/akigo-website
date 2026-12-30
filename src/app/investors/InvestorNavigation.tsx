"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, LayoutGrid } from "lucide-react";
import { topics, type InvestorTopic } from "./investorTopics";
import s from "./art.module.css";

function followOldLink() {
  const fragment = window.location.hash.slice(1);
  const target = topics.find(([path,,old]) => fragment === old || fragment === path);
  if (target) window.location.replace("/investors/" + target[0] + window.location.search);
}

export function InvestorNavigation({ current }: { current: InvestorTopic }) {
  const [expanded, setExpanded] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const list = useId();
  const label = topics.find(([path]) => path === current)?.[1];

  useEffect(() => {
    if (current !== "home") return;
    followOldLink();
    window.addEventListener("hashchange", followOldLink);
    window.addEventListener("pageshow", followOldLink);
    return () => {
      window.removeEventListener("hashchange", followOldLink);
      window.removeEventListener("pageshow", followOldLink);
    };
  }, [current]);

  return (
    <nav className={s.jump} aria-label="Investor pages" data-investor-pages="v1"
      onKeyDown={event => {
        if (event.key === "Escape" && expanded) {
          setExpanded(false);
          button.current?.focus();
        }
      }}>
      <div className={s.wrap}>
        <button type="button" className={s.topicButton} ref={button}
          aria-expanded={expanded} aria-controls={list} onClick={() => setExpanded(value => !value)}>
          <LayoutGrid size={18} aria-hidden="true" />
          <span>Investor pages</span>
          {label && <strong>{label}</strong>}
          <ChevronDown size={18} aria-hidden="true" />
        </button>
        <div className={s.topicList} id={list} data-open={expanded}>
          {topics.map(([path, title]) => (
            <Link key={path} href={"/investors/" + path} prefetch={false}
              aria-current={current === path ? "page" : undefined}
              onClick={() => setExpanded(false)}>{title}</Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
