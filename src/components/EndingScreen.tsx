import { useState } from "react";
import type { EndingContent, RelationshipEvaluationContent, RelationState } from "../content/schema.ts";
import type { AvailableMbtiType } from "../content/content-pack.ts";
import { AppHeader } from "./AppHeader.tsx";
import { Icon } from "./Icons.tsx";
import { RelationMeters } from "./RelationMeters.tsx";

interface EndingScreenProps {
  ending: EndingContent;
  mbtiType: AvailableMbtiType;
  evaluation?: RelationshipEvaluationContent;
  state: RelationState;
  completedQuestion: number;
  onRestart: () => void;
  onBack: () => void;
}

export async function copyCurrentLink(): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(window.location.href);
    return;
  }

  const input = document.createElement("textarea");
  input.value = window.location.href;
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.append(input);
  input.select();
  const didCopy = document.execCommand("copy");
  input.remove();

  if (!didCopy) {
    throw new Error("The browser rejected the clipboard fallback.");
  }
}

export function EndingScreen({
  ending,
  mbtiType,
  evaluation,
  state,
  completedQuestion,
  onRestart,
  onBack,
}: EndingScreenProps) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  const handleCopy = async () => {
    try {
      await copyCurrentLink();
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  return (
    <main className="page-shell ending-page">
      <AppHeader backLabel="换个人聊聊" onBack={onBack} />

      <article className="ending-sheet">
        <p className="ending-progress">{mbtiType} · {completedQuestion === 10 ? "走完十幕" : `停在第 ${completedQuestion} 题`}</p>
        <h1>{ending.title}</h1>
        {evaluation ? <span className="evaluation-stamp">{evaluation.title}</span> : null}

        <blockquote className="ending-core-copy">{ending.coreCopy}</blockquote>
        <RelationMeters state={state} exact />

        <section className="ending-explanation">
          <h2>为什么会走到这一步</h2>
          <p>{ending.reasonCopy}</p>
          <h2>{evaluation ? "相处小结" : "关系小结"}</h2>
          <p>{evaluation?.copy ?? ending.stateSummary}</p>
        </section>
      </article>

      <div className="ending-actions">
        <button className="primary-button" type="button" onClick={onRestart}>
          <Icon name="restart" />
          再玩一次
        </button>
        <button className="secondary-button" type="button" onClick={handleCopy}>
          <Icon name="copy" />
          {copyStatus === "copied" ? "链接已复制" : "复制链接分享"}
        </button>
        {copyStatus === "error" ? <p className="copy-error">没复制成功，直接从浏览器地址栏复制吧。</p> : null}
        <button className="text-button" type="button" onClick={onBack}>
          <Icon name="arrow-left" />
          换个人聊聊
        </button>
      </div>

      <p className="disclaimer">这里的 {mbtiType} 只是按网络常见印象写的虚构角色，纯属娱乐，不代表现实中的所有 {mbtiType}。</p>
    </main>
  );
}
