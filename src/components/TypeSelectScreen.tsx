import { AppHeader } from "./AppHeader.tsx";
import { AVAILABLE_MBTI_TYPES, TYPE_DESCRIPTIONS, type AvailableMbtiType } from "../content/content-pack.ts";

export function TypeSelectScreen({ onStart, loadingType, loadError }: {
  onStart: (type: AvailableMbtiType) => void;
  loadingType: AvailableMbtiType | null;
  loadError: string;
}) {
  return (
    <main className="page-shell select-page">
      <AppHeader />
      <section className="select-intro">
        <h1>你想先认识哪一种人？</h1>
        <p>不用测性格，也没有标准答案。挑一个想认识的人，在十次相处里做决定，看你们最后会变成什么关系。</p>
        {loadingType ? <p role="status">正在加载 {loadingType} 的故事……</p> : null}
        {loadError ? <p role="alert">{loadError}</p> : null}
      </section>

      <section className="available-types" aria-label="可选人格类型">
        {AVAILABLE_MBTI_TYPES.map((type) => {
          const titleId = `${type.toLowerCase()}-title`;
          return (
            <article className="featured-type" aria-labelledby={titleId} key={type}>
              <div>
                <h2 id={titleId}>{type}</h2>
                <p>{TYPE_DESCRIPTIONS[type]}</p>
              </div>
              <button className="primary-button" type="button" disabled={loadingType !== null} onClick={() => onStart(type)}>
                {loadingType === type ? `正在加载 ${type}…` : `开始认识 ${type}`}
              </button>
            </article>
          );
        })}
      </section>

      <p className="disclaimer">这里的人物来自大家聊 MBTI 时常提起的梗和印象，纯属娱乐，别往现实里硬套。</p>
    </main>
  );
}
