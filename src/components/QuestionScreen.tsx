import type { Question, QuestionOption, RelationState } from "../content/schema.ts";
import type { AvailableMbtiType } from "../content/content-pack.ts";
import { AppHeader } from "./AppHeader.tsx";
import { RelationMeters } from "./RelationMeters.tsx";
import { StageProgress } from "./StageProgress.tsx";

interface QuestionScreenProps {
  question: Question;
  mbtiType: AvailableMbtiType;
  state: RelationState;
  onChoose: (option: QuestionOption) => void;
  onBack: () => void;
}

export function QuestionScreen({ question, mbtiType, state, onChoose, onBack }: QuestionScreenProps) {
  return (
    <main className="page-shell game-page">
      <AppHeader backLabel="换个人聊聊" onBack={onBack} />
      <StageProgress stage={question.stage} order={question.order} />
      <RelationMeters state={state} />

      <section className="event-sheet" aria-labelledby="question-prompt">
        <div className="scene-strip">
          <span className="sheet-label">这一幕</span>
          <p>{question.scene}</p>
        </div>
        <blockquote className="npc-quote">{question.npcQuote}</blockquote>

        <fieldset className="response-fieldset">
          <legend id="question-prompt">{question.prompt}</legend>
          <div className="response-list">
            {question.options.map((option, index) => (
              <button className="response-option" key={option.id} type="button" onClick={() => onChoose(option)}>
                <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                <span>{option.text}</span>
                <span className="option-mark" aria-hidden="true" />
              </button>
            ))}
          </div>
        </fieldset>
      </section>

      <p className="disclaimer">这里的 {mbtiType} 只是按网络常见印象写的虚构角色，纯属娱乐，不代表现实中的所有 {mbtiType}。</p>
    </main>
  );
}
