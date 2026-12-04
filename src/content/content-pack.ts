import type {
  EndingContent,
  FuzzyFeedbackContent,
  Question,
  RelationshipEvaluationContent,
} from "./schema.ts";

export const AVAILABLE_MBTI_TYPES = [
  "INTJ",
  "ENTJ",
  "ESTJ",
  "ESTP",
  "ENTP",
  "ENFP",
  "ENFJ",
  "ESFJ",
  "ESFP",
  "INTP",
  "INFJ",
  "INFP",
  "ISTJ",
  "ISFJ",
  "ISFP",
  "ISTP",
] as const;

export type AvailableMbtiType = (typeof AVAILABLE_MBTI_TYPES)[number];

export interface ContentPack {
  readonly type: AvailableMbtiType;
  readonly description: string;
  readonly questions: readonly Question[];
  readonly endings: readonly EndingContent[];
  readonly relationshipEvaluations: readonly RelationshipEvaluationContent[];
  readonly fuzzyFeedback: readonly FuzzyFeedbackContent[];
}

export const TYPE_DESCRIPTIONS = {
  INTJ: "习惯先把事想透再开口，也会突然低电量。和 TA 相处，得慢慢摸清默契与留白的分寸。",
  ENTJ: "约会都能排成高效行程，遇到问题总想立刻修好。和 TA 靠近，不只是并肩往前冲，也要学会慢半拍。",
  ESTJ: "说好的事一定会落地，计划里却很少留空格。想走进 TA 的生活，光靠嘴上答应可不够。",
  ESTP: "关门了就换一条路，临时起意比攻略更常见。和 TA 在一起不缺热闹，难的是热闹过后的分寸。",
  ENTP: "脑洞随时拐弯，聊天总像接梗大赛。和 TA 碰出火花很容易，把新鲜感过进日常才见真章。",
  ENFP: "消息像烟花一样噼里啪啦，开心时想把全世界都分你一半。但小太阳也有没电的晚上。",
  ENFJ: "总能把场子照顾得热热闹闹，也习惯替别人操心。和 TA 相处，别忘了问问 TA 自己累不累。",
  ESFJ: "下雨会顺路撑伞，聚会总记着给你留座。在那些细碎的日常照顾里，看你们能不能把心意说透。",
  ESFP: "路过有趣的小店就想拉你进去逛逛，冷场也不必谁硬撑。和 TA 相处很松弛，但承诺一样要算数。",
  INTP: "回消息可能隔两天，一开口却能丢来一篇长文。在各自发呆和思想碰出火花之间，找你们的节奏。",
  INFJ: "雨天书店里安静聊起同一本书，心里有很多弯弯绕绕却不爱催人。和 TA 靠近，急不得，也敷衍不得。",
  INFP: "记得住你随口提过的小事，散场后又会躲回安静角落。理想很长，日子很近，看你们怎么落到一起。",
  ISTJ: "话不多，连约会时间都会先列好备选。TA 不太会说漂亮话，认真和在意全藏在件件着落里。",
  ISFJ: "人少一点话才会多起来，包里总备着你刚好用得上的东西。体贴顺手，不代表什么委屈都要吞下去。",
  ISFP: "看展不用硬夸好看，安静待着也不算冷场。TA 说话总是温温和和，但心里那条底线比看起来清楚。",
  ISTP: "能动手绝不多废话，也不爱被贴上现成标签。给彼此留够各自呼吸的空档，关系反而走得稳。",
} as const satisfies Record<AvailableMbtiType, string>;
