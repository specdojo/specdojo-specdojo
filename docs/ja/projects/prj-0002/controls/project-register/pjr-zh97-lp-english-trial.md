---
specdojo:
  id: prj-0002:pjr-zh97-lp-english-trial
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: opus-executor
  registered_at: "2026-12-23T12:55:07Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-24T13:20:13Z"
  conclusion: LP の英語版の土台（言語ごとの辞書・英語のページ・言語の切り替え）と、Hero・Problems の英訳を作り、0.20.0 の英語の文書に合わせた。利用者が試訳を確かめた
  derived_from:
    - PJR-Z6NM
---

# PJR-ZH97 LP の英語版の土台を作り、Hero と Problems を試しに訳す

## 1. 概要

LP の英語版の土台として、文言を日本語と英語の辞書に分け、部品が言語を受け取って描く仕組みと、英語のページ（`/en/`）・言語の切り替えを作る。その上で Hero と Problems の 2 節を試しに英訳し、利用者に見てもらう。残りの節の訳とレビューは、利用者の確認の後に別の項目で行う（親は [[prj-0002:pjr-z6nm-lp-english-version]]）。

## 2. 入力

- 2026-12-23 に collab-a が、英語版の組み立て方を「文言を言語ごとの辞書に分け、部品は言語を受け取って描く。日本語は /、英語は /en/」（案 A）に決めた。英語の部品を複製する案は、レイアウトの直しが 2 か所になり両言語がずれやすいため見送った
- 訳語は PJR-Z6NM の対応結果の訳語の一覧に従う。売り文句 12 文の訳は collab-a が確かめ済み。用語集と翻訳標準の正本は specdojo-cli の feature/v0.20.0-i18n（afe34db）にあり、この項目の executor からは見えないため、必要な訳語は一覧に書き写してある
- PJR-BQAT の決定: 英語版から文書へのリンクは当面、日本語の文書へ向けて (Japanese) と添える。LP の英語版の公開は英語の文書の公開（0.20.0 の見込み）まで待つ
- 翻訳標準の要点: 原文に足さない・削らない・要約しない。規則や約束の強さを変えない。アメリカ英語。コマンド・オプション・種類名・状態名・製品名は訳さない。売り文句は約束の中身を変えない範囲で自然な英語にしてよい

## 3. 完了条件

- 変えるのは specdojo-lp の次のファイルに限る: `src/pages/index.astro`、新しく作る `src/pages/en/index.astro`、`src/layouts/BaseLayout.astro`、`src/components/SiteHeader.astro`、`src/components/SiteFooter.astro`、`src/components/sections/Hero.astro`、`src/components/sections/Problems.astro`、新しく作る言語の辞書のファイル（`src/i18n/` の下。分け方は executor が決める）、言語の設定が要る場合の `astro.config.mjs`。`package.json`・`CHANGELOG.md`・`src/lib/links.ts` のリンク先と、ほかの節の部品は変えない。
- 辞書: Hero と Problems の文言、ページの title と description、ヘッダーとフッターの文言、画像の代替テキストを、日本語と英語の辞書に分ける。英語の辞書が日本語の辞書と同じキーをすべて持つことを型で保証し、キーが欠けると typecheck が落ちる。日本語の文言は一字も変えずに辞書へ移す。
- 部品は表示する言語を受け取り、その言語の辞書の文言を描く。`BaseLayout` は言語を受け取り、`html` の `lang` をその値にする。
- 英語のページ（`/en/`）は、`lang` が `en` で、英語の title と description を持ち、ヘッダー・Hero・Problems・フッターを英語で表示する。まだ訳していない節（RegisterTypes 以降）は英語のページに置かない。
- 言語の切り替え: ヘッダーに、日本語のページでは英語のページへ、英語のページでは日本語のページへのリンクを置く。両方のページの head に、互いを指す `hreflang` の alternate のリンクを置く。
- 英語のページから文書へのリンク（ヘッダーとフッター）は、日本語の文書へ向けたまま「(Japanese)」と添える（PJR-BQAT の決定）。
- 訳語は、親の個票の対応結果にある訳語の一覧に従う。一覧に無い語は executor が決め、原文と訳を個票の対応結果に書く。
- 訳は原文に足さない・削らない・要約しない。約束の強さ・条件・数値を変えない。Hero の「人類最大の借金」が比喩であるという注記を、同じ強さで残す。売り文句は一覧の訳を使う。アメリカ英語で書く。
- マスコットの画像は変えない。画像の中に日本語の文字があるかを確かめ、結果を個票の対応結果に書く。
- 訳した文を、原文と訳を並べた表で個票の対応結果に書く。次のレビューの項目で原文と 1 文ずつ照合するのに使う。
- `CHANGELOG.md` は変えない。追加する行の区分と文案を個票の対応結果に書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- specdojo-lp の format-check・lint-md・lint-ts・typecheck・build が、親の検証として通る。executor には流させない。
- 日本語のページの表示が変わらないことは、統合の後に orchestrator が確かめる。統合の前後で build した日本語のページの HTML を比べ、差分が言語の切り替えと alternate のリンクだけであることを確かめる。

- （2 回目）0.20.0 で英語の文書が公開されたため、英語のページの文書へのリンク（ヘッダー・フッター・Hero の Quick Start）は `https://docs.specdojo.org/en/` の下の同じ文書へ向け、文言から「(Japanese)」を外す。上の「日本語の文書へ向けたまま」の条件は、この条件に置き換える。日本語のページのリンク先と文言は変えない。
- （2 回目）`src/lib/links.ts` は、言語ごとの文書の URL を返すために変えてよい。ほかの節の部品が使っている今の定数の名前と値は変えない。英語の辞書などに残る、日本語の文書へ向けるという説明のコメントも直す。
- （2 回目）英語の訳を次のとおり直す。「引き継ぎ」は handover ではなく handoff、「前提」は assumptions ではなく premises、見出し「速くつくるだけでは、未来に残らない」は「Building fast alone leaves nothing for the future」とする。ほかの訳は変えない。日本語の辞書は変えない。
- （2 回目）個票の対応結果の「原文と訳」の表・決めた点・CHANGELOG の文案・残課題を、直した後の内容に合わせる。

## 4. 作業内容

| No  | 作業                                                                                           | 担当                  | 状態 | メモ                                                              |
| --- | ---------------------------------------------------------------------------------------------- | --------------------- | ---- | ----------------------------------------------------------------- |
| 1   | 文言の辞書と、部品・BaseLayout が言語を受け取る仕組みを作る                                    | opus-executor         | done | 対応結果の「実施内容」                                            |
| 2   | Hero と Problems、ヘッダーとフッター、title と description を英訳する                          | opus-executor         | done | 対応結果の「原文と訳」                                            |
| 3   | 英語のページと言語の切り替え、alternate のリンクを作る                                         | opus-executor         | done | 対応結果の「実施内容」                                            |
| 4   | 統合の後に、日本語のページの差分と英語のページの日本語の残りを確かめる                         | specdojo-orchestrator | done | 対応結果の「統合の後の確かめ」。site のドメインは利用者に確かめる |
| 5   | 試訳を利用者に見てもらう                                                                       | BA                    | done | 2026-12-24 に利用者が見て、このままでよいと確かめた               |
| 6   | （2 回目）文書へのリンクを英語の文書へ向け、訳語を直す                                         | opus-executor         | done | 対応結果の「2 回目の実施内容」                                    |
| 7   | （2 回目）統合の後に、日本語のページの表示が変わらないことと、英語のページのリンク先を確かめる | specdojo-orchestrator | open | 統合の後の作業のため、executor は行わない                         |

## 5. 対応結果

### 5.1. 実施内容

| specdojo-lp のファイル                                                                                  | 内容                                                                                                               |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `src/i18n/ja.ts`                                                                                        | 日本語の辞書。元の部品から文言を移した                                                                             |
| `src/i18n/en.ts`                                                                                        | 英語の辞書                                                                                                         |
| `src/i18n/index.ts`                                                                                     | 辞書の型（日本語の辞書から導く）、言語の一覧、言語ごとのトップページのパス。キーか配列の要素が欠けると型が合わない |
| `src/pages/index.astro`、`src/pages/en/index.astro`                                                     | 日本語と英語のページ。英語のページは訳の済んだ Hero と Problems だけを置く                                         |
| `src/layouts/BaseLayout.astro`                                                                          | 言語を受け取って `html` の `lang` にし、`hreflang` の alternate のリンクを置く                                     |
| `src/components/SiteHeader.astro`、`SiteFooter.astro`、`sections/Hero.astro`、`sections/Problems.astro` | 言語を受け取り、辞書の文言を描く。ヘッダーに言語の切り替えを置く                                                   |
| `astro.config.mjs`                                                                                      | `hreflang` を絶対 URL で書くため、`site` に `https://specdojo.org` を設定した                                      |

- マスコットの画像 `dojo-otter.webp` を開いて確かめた。画像の中の文字は英字の「SPEC」だけで、日本語の文字は無い。
- 型の確かめ: 英語の辞書からキーを 1 つ、配列の要素を 1 つ除いた値が、どちらも辞書の型に合わずエラーになることを、作業用のコードで確かめた。

2 回目の実施内容（2026-12-24）:

- `src/lib/links.ts` に、言語ごとの文書の URL を返す `getDocsBase` と `getQuickStartUrl` を加えた。ほかの節が使う定数の名前と値は変えていない。
- `SiteHeader.astro`・`SiteFooter.astro`・`Hero.astro` は、この関数で表示する言語の文書へリンクする。リンク先の `https://docs.specdojo.org/en/` と Quick Start の英語のページは、開いて英語の文書であることを確かめた。
- `src/i18n/en.ts` の文言から「(Japanese)」を外し、日本語の文書へ向けるという説明のコメントを消した。訳は、完了条件の「引き継ぎ」「前提」と見出しの 3 点だけを直した。`src/i18n/ja.ts` は変えていない。

### 5.2. 原文と訳

ページとヘッダー・フッター:

| 辞書のキー              | 原文                                                                                                                           | 訳                                                                                                                                                                                                                                     |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `meta.title`            | SpecDojo — 人類最大の借金、理解の負債。記して、形にして、磨き続ける。                                                          | SpecDojo — Humanity's greatest debt: comprehension debt. Record, give it form, and keep sharpening it.                                                                                                                                 |
| `meta.description` 1    | SpecDojo は、継続的仕様工学（Continuous Specification Engineering; CSpE）の道場です。                                          | SpecDojo is a dojo for Continuous Specification Engineering (CSpE).                                                                                                                                                                    |
| `meta.description` 2    | 判断とその理由を記し、要求・仕様・設計の成果物に形にし、変更に合わせて磨き続けることで、理解の負債を増やさない開発を支えます。 | By recording decisions and their reasons, giving them form as deliverables for needs, specifications, and designs, and continuing to sharpen them as things change, it supports development that does not increase comprehension debt. |
| `header.docs`           | ドキュメント                                                                                                                   | Docs                                                                                                                                                                                                                                   |
| `header.switchLanguage` | English（新設。切り替え先の言語の名前）                                                                                        | Japanese                                                                                                                                                                                                                               |
| `footer.docs`           | ドキュメントサイト                                                                                                             | Documentation site                                                                                                                                                                                                                     |

Hero（`hero`）:

| 辞書のキー               | 原文                                                                                                             | 訳                                                                                                                                                        |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `eyebrow`                | はじめよう、Spec道（仕様道）                                                                                     | Begin your Spec-Dō (the way of specification)                                                                                                             |
| `titleLead`・`titleMain` | 人類最大の借金、理解の負債                                                                                       | Humanity's greatest debt: comprehension debt                                                                                                              |
| `question`               | AI は、つくる速度を変えた。では、私たちは理解し続けられるだろうか。                                              | AI has changed how fast we build. Can we keep understanding what we build?                                                                                |
| `background` 1           | 人は、つくり、決め、変え続けます。                                                                               | People keep building, deciding, and changing things.                                                                                                      |
| `background` 2           | しかし、何のためにつくったのか、なぜその選択をしたのか、どんな前提があったのかは、時間とともに失われていきます。 | But what something was built for, why a choice was made, and what premises lay behind it are lost over time.                                              |
| `background` 3           | AI で成果物をつくる速度が上がるほど、その背景を理解し、説明し、引き継ぐことが大切になります。                    | The faster we build deliverables with AI, the more important it becomes to understand, explain, and hand over the background behind them.                 |
| `introduction` 1         | SpecDojo は、継続的仕様工学（Continuous Specification Engineering; CSpE）の道場です。                            | SpecDojo is a dojo for Continuous Specification Engineering (CSpE).                                                                                       |
| `introduction` 2         | Spec道（仕様道）は、この分野の愛称です。                                                                         | Spec-Dō (the way of specification) is the nickname for this field.                                                                                        |
| `introduction` 3         | 仕様を継続して保つこの分野の実践を通して、理解の負債を増やさない開発を支えます。                                 | Through the practice of this field, which continuously maintains specifications, SpecDojo supports development that does not increase comprehension debt. |
| `signature`              | 記して、形にして、磨き続ける。                                                                                   | Record, give it form, and keep sharpening it.                                                                                                             |
| `startAction`            | 5 つの手順で始める                                                                                               | Start in 5 steps                                                                                                                                          |
| `runAction`              | 4 つの手順で回す                                                                                                 | Run the cycle in 4 steps                                                                                                                                  |
| `quickStartAction`       | Quick Start を読む                                                                                               | Read the Quick Start                                                                                                                                      |
| `metaphorNote` 1         | 「人類最大の借金」は、問題の大きさを伝えるための比喩です。                                                       | “Humanity's greatest debt” is a metaphor to convey the size of the problem.                                                                               |
| `metaphorNote` 2         | 負債の額などを実証的に比べた主張ではありません。                                                                 | It is not a claim based on an empirical comparison of the amounts of debts or the like.                                                                   |
| `mascotAlt`              | 道着を着たカワウソが、筆で書き、SPEC の板を削り出し、磨き上げる 3 コマ                                           | Three panels of an otter in a dojo uniform writing with a brush, carving out a SPEC board, and polishing it                                               |

Problems（`problems`）:

| 辞書のキー              | 原文                                                                                                                                                                           | 訳                                                                                                                                                                                                                                    |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `debt.heading`          | 理解の負債とは                                                                                                                                                                 | What is comprehension debt?                                                                                                                                                                                                           |
| `debt.definition`       | 理解の負債（Comprehension Debt）とは、つくったものや決めたことの背景・意図・前提を、共有・記録・更新しきれないことで、将来の理解・変更・引き継ぎに余計な労力がかかる状態です。 | Comprehension debt is the state in which future understanding, change, and handoff take extra effort because the background, intent, and premises behind what was built or decided have not been fully shared, recorded, and updated. |
| `debt.symptoms` 1 title | なぜ決めたのか分からない                                                                                                                                                       | You can't tell why it was decided                                                                                                                                                                                                     |
| `debt.symptoms` 1 body  | 選択肢や判断の理由が、会議やチャットの中に埋もれている。                                                                                                                       | The options and the reasons for decisions are buried in meetings and chats.                                                                                                                                                           |
| `debt.symptoms` 2 title | 何が正しい仕様なのか分からない                                                                                                                                                 | You can't tell which specification is correct                                                                                                                                                                                         |
| `debt.symptoms` 2 body  | 文書、実装、運用が少しずつ食い違っている。                                                                                                                                     | Documents, implementation, and operations are gradually drifting apart.                                                                                                                                                               |
| `debt.symptoms` 3 title | 誰かがいないと進まない                                                                                                                                                         | Work doesn't move forward without a certain person                                                                                                                                                                                    |
| `debt.symptoms` 3 body  | 知識が一人に集まり、引き継ぎのたびに調べ直している。                                                                                                                           | Knowledge is concentrated in one person, and things are investigated all over again at every handoff.                                                                                                                                 |
| `debt.symptoms` 4 title | AI がつくったものを説明できない                                                                                                                                                | You can't explain what AI built                                                                                                                                                                                                       |
| `debt.symptoms` 4 body  | 成果物は増えても、何を確かめ、何を採用したかが追えない。                                                                                                                       | Deliverables increase, but you can't trace what was checked and what was adopted.                                                                                                                                                     |
| `debt.summary` 1        | 理解の負債は、単なる文書の不足ではありません。                                                                                                                                 | Comprehension debt is not simply a lack of documents.                                                                                                                                                                                 |
| `debt.summary` 2        | 判断の経緯と成果物のつながりが失われることが問題です。                                                                                                                         | The problem is that the connection between how decisions were made and the deliverables is lost.                                                                                                                                      |
| `speed.heading`         | 速くつくるだけでは、未来に残らない                                                                                                                                             | Building fast alone leaves nothing for the future                                                                                                                                                                                     |
| `speed.need` 1          | AI に頼めば、コードも文書も、以前より速く形になります。                                                                                                                        | Ask AI, and both code and documents take shape faster than before.                                                                                                                                                                    |
| `speed.need` 2          | しかし、速くつくることと、理解できる状態を保つことは別です。                                                                                                                   | But building fast and keeping things understandable are two different matters.                                                                                                                                                        |
| `speed.need` 3          | 必要なのは文書の量を増やすことではなく、何を目指し、なぜ決め、何をつくり、どう確かめたかを、後からたどれるようにすることです。                                                 | What is needed is not more documents, but the ability to trace afterward what you aimed for, why you decided, what you built, and how you checked it.                                                                                 |
| `speed.approach`        | SpecDojo は、会話の中で生まれた気づきや判断を記録し、成果物と実行につなぎ、変更が起きたときも更新できるようにします。                                                          | SpecDojo lets you record the insights and decisions that arise in conversations, connect them to deliverables and execution, and update them even when changes occur.                                                                 |
| `answer.eyebrow`        | SpecDojo の答え                                                                                                                                                                | SpecDojo's answer                                                                                                                                                                                                                     |
| `answer.heading`        | 記して、形にして、磨き続ける。                                                                                                                                                 | Record, give it form, and keep sharpening it.                                                                                                                                                                                         |
| `answer.steps` 1 verb   | 記して                                                                                                                                                                         | Record                                                                                                                                                                                                                                |
| `answer.steps` 1 title  | 判断を、未来に残す                                                                                                                                                             | Keep decisions for the future                                                                                                                                                                                                         |
| `answer.steps` 1 body 1 | 気づき、問い、問題、選択肢、決定、作業を、register（登録簿）に 1 件ずつ記します。                                                                                              | Record insights, questions, problems, options, decisions, and work in the register, one item at a time.                                                                                                                               |
| `answer.steps` 1 body 2 | 何をするかだけでなく、なぜするか、どうなれば完了かも残します。                                                                                                                 | Keep not only what to do, but also why you do it and what counts as done.                                                                                                                                                             |
| `answer.steps` 2 verb   | 形にして                                                                                                                                                                       | Give it form                                                                                                                                                                                                                          |
| `answer.steps` 2 title  | 意図を、成果物につなぐ                                                                                                                                                         | Connect intent to deliverables                                                                                                                                                                                                        |
| `answer.steps` 2 body 1 | 登録した項目を、要求・要件・仕様・設計・実装などの成果物につなぎます。                                                                                                         | Connect the items you registered to deliverables such as needs, requirements, specifications, designs, and implementations.                                                                                                           |
| `answer.steps` 2 body 2 | AI に作業を任せるときも、目的と完了条件を渡し、計画・実行・結果を追える形にします。                                                                                            | When you entrust work to AI, too, hand over the purpose and done criteria, and make the plan, execution, and results traceable.                                                                                                       |
| `answer.steps` 3 verb   | 磨き続ける                                                                                                                                                                     | Keep sharpening                                                                                                                                                                                                                       |
| `answer.steps` 3 title  | 変化しても、理解を失わない                                                                                                                                                     | Don't lose understanding, even as things change                                                                                                                                                                                       |
| `answer.steps` 3 body 1 | 成果物を確かめ、判断と結果を記録し、改善点を次の作業につなぎます。                                                                                                             | Check deliverables, record decisions and results, and connect improvements to the next work.                                                                                                                                          |
| `answer.steps` 3 body 2 | 仕様書を一度書いて終わりにせず、変化に合わせて育てます。                                                                                                                       | Don't stop at writing a specification once; grow it as things change.                                                                                                                                                                 |
| `answer.closing`        | 一度きりの文書化から、継続的な理解の維持へ。                                                                                                                                   | From one-off documentation to understanding that is kept up continuously.                                                                                                                                                             |

### 5.3. 一覧に無く、executor が決めた語

| 原文               | 訳                   | 理由                                                                                                  |
| ------------------ | -------------------- | ----------------------------------------------------------------------------------------------------- |
| 要求／要件         | needs / requirements | 型の文書が「要求（Needs）」「要件（Requirements）」と書き分けているため、description と本文でそろえた |
| 気づき             | insight              | 2 か所で同じ語にした                                                                                  |
| 愛称               | nickname             | -                                                                                                     |
| 回す               | run the cycle        | `Run` だけでは何を回すかが伝わらない。始め方の節の見出しも同じ訳にそろえる                            |
| 道着               | dojo uniform         | 代替テキストのため、説明なしで通じる語にした                                                          |
| ドキュメントサイト | documentation site   | 一覧の訳。フッターの単独の表示のため先頭を大文字にした                                                |

### 5.4. 迷って決めた点

- 言語の切り替えの表示: 英語のページでは「Japanese」とした。その言語の表記「日本語」のほうが日本語の読者は見つけやすいが、親の個票の「英語版に日本語の文字が残っていない」という完了条件を優先した。変えるときは `header.switchLanguage` の 1 語を直す。
- 「判断の経緯と成果物のつながり」は、経緯と成果物の間のつながりと読んで訳した。「判断の経緯」と「成果物のつながり」の 2 つとも読めるため、レビューで確かめる。
- 「（Comprehension Debt）」と「（登録簿）」の併記は、英語では同じ語の繰り返しになるため書かない。
- 英語のページの「Start in 5 steps」と「Run the cycle in 4 steps」は、`#start` と `#run` を指すが、始め方の節が無いため今は押しても移動しない。残りの節を訳すと動くため、日本語のページと同じリンクのままにした。
- 「引き継ぎ」と「前提」は、親の個票の「0.20.0 の公開に合わせた訳語の見直し」に合わせて handoff と premise にした。`hero.background` の「引き継ぐ」は動詞のため、hand over のままにした。
- 言語ごとの URL を返す関数は、英語のページが使うトップページと Quick Start の分だけ作った。ほかの文書へのリンクを持つ節は、訳すときに同じ形で足す。
- alternate のリンクは、各ページに自分自身と相手の両方を置いた。
- 見出しの 2 つの句の間の空白は、Astro が改行を取り除くため、辞書の `titleSeparator` に持たせた。日本語では空にし、表示を変えない。

### 5.5. CHANGELOG の文案

区分は「追加」とする。

- 英語のページ（`/en/`）の土台を加えました。ヘッダーから日本語と英語のページを行き来できます。英語のページには、まずヒーローと「理解の負債とは」から「SpecDojo の答え」までの節を載せました。文書へのリンクは英語の文書へ向けています。

### 5.6. 残課題

- 公開の前倒しに注意する。`develop` を `main` へ取り込むと、英語のページとヘッダーの「English」のリンクも本番に出る。英語版の公開は残りの節の訳とレビューの後（親の個票の完了条件）のため、それまでに LP をリリースする場合は、先にこの変更の扱いを決める。
- specdojo-lp の `README.md` の「構成」の表に、`src/i18n/` と `src/pages/en/index.astro` の行を足す。この項目では変えられないため、残りの節を訳す項目に含める。
- 320px ほどの狭い幅では、ヘッダーの 2 つのリンクが 2 段に折り返す見込みである。作業 No.4 と No.5 で表示を確かめる。

### 5.7. 統合の後の確かめ（orchestrator、2026-12-23）

1 回目の統合の記録である。2 回目の直しの確かめは作業 No.7 で行う。

- specdojo-lp の `develop`（fe404a4）で `format:check`・`lint:md`・`lint:ts`・`typecheck`・`build` を流し直し、すべて通った。
- 統合の前後の差分は 11 ファイルで、完了条件で許したファイルだけだった。
- 統合の前（5f6d684）と後で build した日本語のページの HTML を比べた。差分は alternate のリンク 2 行と、ヘッダーの English のリンク（とそれを包む要素）だけで、ほかの表示は変わっていない。
- 英語のページの HTML に、日本語の文字（漢字・ひらがな・カタカナ・全角の記号）は残っていない。`lang` は `en`、title・description・代替テキストは英語で、文書へのリンク 3 か所に「(Japanese)」が添えてある。
- 売り文句（一覧の C1〜C4・C8）は、一覧の訳のとおりだった。
- `astro.config.mjs` の `site` の `https://specdojo.org` は executor が決めた値で、LP のリポジトリに根拠が無い。公開のドメインを利用者に確かめる。

- 2 回目の統合の後の確かめ（orchestrator、2026-12-24、specdojo-lp の `develop` 36cd1fd）:
  - `format:check`・`lint:md`・`lint:ts`・`typecheck`・`build` がすべて通った。
  - 1 回目からの差分は、文書のリンクの切り替えと、完了条件で指定した訳だけだった。日本語のページの HTML は 1 回目の版と同じだった。
  - 英語のページに「(Japanese)」・handover・assumptions・日本語の文字は残っていない。文書へのリンクはどちらも英語の文書を指し、開けた。
  - 幅 1280px と 390px の画面で、崩れとヘッダーの折り返しが無いことを見た。320px は見ていない。
  - 1 回目に残した `site` のドメインは、`https://specdojo.org` で公開中の LP が開くことを確かめた。

## 6. 関連ドキュメント

- [[prj-0002:pjr-z6nm-lp-english-version]]: 親の項目。訳語の一覧の参照元
- [[prj-0002:pjr-bqat-lp-english-prerequisites]]: 文書へのリンクと公開の時期の決定
