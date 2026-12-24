---
specdojo:
  id: prj-0002:pjr-58bc-lp-english-review
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: fable-executor
  registered_at: "2026-12-24T13:47:49Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-24T15:30:00Z"
  conclusion: 英語のページの 406 文を原文と照合して 20 か所を直し、本文の文字を一段大きくし、init の例に英語の指定を足した
  derived_from:
    - PJR-Z6NM
  depends_on:
    - PJR-ZJKM
---

# PJR-58BC LP の英語のページをレビューし、文字の大きさと init の言語の指定を直す

## 1. 概要

LP の英語のページを公開できる状態にする。訳した agent とは別の agent が、原文と 1 文ずつ照合して訳を直す。あわせて、英語のページの本文の文字を一段大きくし、始め方のコマンドに言語の指定を足す（親は [[prj-0002:pjr-z6nm-lp-english-version]]、訳は [[prj-0002:pjr-zh97-lp-english-trial]] と [[prj-0002:pjr-zjkm-lp-english-rest]]）。

## 2. 入力

- 2026-12-24 に利用者が、英語のページの文字が小さいと指摘し、英語のページだけ本文を一段大きくする案を承認した。日本語のページは、英語版の結果を見てから別に決める
- 0.20.0 の init --yes は、英語の端末でも画面と型が日本語になる。--kata-locale en を付けると、画面（`output_locale`）も型も英語になることを orchestrator が試して確かめた

## 3. 完了条件

- 変えるのは specdojo-lp の `src/i18n/en.ts`、`src/styles/global.css`、`src/components/sections/GetStarted.astro` に限る。コマンドを言語で分けるために要る場合だけ、`src/i18n/ja.ts` にキーを足してよい。日本語の文言・`package.json`・`CHANGELOG.md` は変えない。
- 照合: 英語の辞書のすべての文を、日本語の辞書の同じキーの文と 1 文ずつ照合する。見る観点は、主体・動作・強さ・条件・例外・数値・範囲・抜け・足しすぎである。その後、英語だけを通して読み、不自然な文と訳語のばらつきを直す。最後に、直した文を原文ともう一度照合する。
- 訳語は、親の個票の対応結果にある訳語の一覧に従い、一覧と 5.5 の節が違う場合は 5.5 に従う。利用者が確かめた売り文句（一覧の C1〜C12）は変えない。変えたほうがよいものは、変えずに案と理由を個票の対応結果に書く。
- 訳した agent が迷ったと書いた点（「判断の経緯と成果物のつながり」「空の projects」「規模と依存関係の管理」）について、原文の読みを確かめ、結論を書く。原文だけでは決まらない場合は、そのように書く。
- 記録: 意味の誤りは「原文・直す前・直した訳・理由」の表に、言い回しだけの直しは別の表に、節ごとに個票の対応結果に書く。照合した文の数も節ごとに書く。
- 言語の指定: 英語のページの「Start with commands」の `npx specdojo init --yes` の例に `--kata-locale en` を足し、日本語のページの例は変えない。説明の文に、画面と型を英語にするための指定だと分かる短い 1 文を足す。日本語の原文に無い文を足すのは、この 1 文だけとする。
- 文字の大きさ: 英語のページだけ、次のとおりにする（`html` の `lang` で分ける）。body-large は 1.125rem（行の高さ 1.75rem）、body-medium は 1rem（1.5rem）、body-small は 0.875rem（1.25rem）、label-medium は 0.875rem（1.25rem）。見出し・ボタンなど、ほかの大きさは変えない。日本語のページの大きさは変えない。
- `CHANGELOG.md` に足す行の区分と文案を、個票の対応結果に書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- specdojo-lp の format-check・lint-md・lint-ts・typecheck・build が、親の検証として通る。executor には流させない。
- 統合の後に orchestrator が次を確かめる。日本語のページの HTML と表示が変わらないこと、両方のページの節・手順・発言・表の行の数が一致すること、英語のページに日本語の文字が残っていないこと、幅 1280px・390px・320px の全体（コマンドのタブを含む）で崩れがないこと、英語のページの始め方のコマンドが 0.20.0 で英語の画面で動くこと。

## 4. 作業内容

| No  | 作業                                                 | 担当                  | 状態 | メモ                                               |
| --- | ---------------------------------------------------- | --------------------- | ---- | -------------------------------------------------- |
| 1   | 原文と 1 文ずつ照合し、訳を直して記録する            | fable-executor        | done | 対応結果の「照合の結果」から「迷って決めた点」まで |
| 2   | 始め方のコマンドに言語の指定を足す                   | fable-executor        | done | 対応結果の「実施内容」                             |
| 3   | 英語のページの本文の文字を大きくする                 | fable-executor        | done | 対応結果の「実施内容」                             |
| 4   | 統合の後に、表示・日本語のページ・コマンドを確かめる | specdojo-orchestrator | done | 対応結果の「統合の後の確かめ」                     |

## 5. 対応結果

### 5.1. 実施内容

| specdojo-lp のファイル                     | 内容                                                                                                                                                                                   |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/i18n/en.ts`                           | 照合で見つけた 20 か所の訳を直し、`getStarted.command.init.body` に言語の指定の説明を 1 文足した                                                                                       |
| `src/components/sections/GetStarted.astro` | 英語のページのときだけ、`npx specdojo init --yes` の例の末尾に `--kata-locale en` を付ける。日本語のページのコマンドは変わらない                                                       |
| `src/styles/global.css`                    | `html[lang="en"]` で、body-large・body-medium・body-small・label-medium の大きさと行の高さの変数を完了条件の値に上書きした。字間・太さ・ほかの段階と、日本語のページの値は変えていない |

- `src/i18n/ja.ts`・`package.json`・`CHANGELOG.md` は変えていない。
- 足した文は「Adding --kata-locale en makes the screens and the kata English.」で、`--yes` の説明の文の直後に置いた。日本語の原文に無い文は、この 1 文だけである。

### 5.2. 照合の結果

`ja.ts` と `en.ts` を同じキーで並べ、1 文ずつ照合した。その後に英語だけを通して読み、直した文を原文ともう一度照合した。数は、訳の項目（[[prj-0002:pjr-zh97-lp-english-trial]] と [[prj-0002:pjr-zjkm-lp-english-rest]]）の「原文と訳」の表の行（1 文または 1 つの見出し・ラベル）で数えた。

| 節                         | 照合した文 | 意味の直し | 言い回しの直し |
| -------------------------- | ---------- | ---------- | -------------- |
| ページ・ヘッダー・フッター | 6          | 0          | 1              |
| Hero                       | 16         | 0          | 1              |
| Problems                   | 32         | 1          | 1              |
| RegisterTypes              | 38         | 0          | 3              |
| Faq                        | 18         | 0          | 1              |
| Collaboration              | 13         | 0          | 2              |
| GetStarted と Tabs         | 144        | 1          | 1              |
| NextSteps                  | 12         | 1          | 0              |
| Roadmap                    | 50         | 2          | 1              |
| Closing                    | 10         | 0          | 0              |
| Supplement                 | 26         | 1          | 0              |
| ToolFit                    | 41         | 0          | 3              |
| 合計                       | 406        | 6          | 14             |

- GetStarted の会話の確認と承認（「May I proceed?」「Yes, please.」）は、表では 1 行ずつだが、7 か所ずつすべてを見た。
- 約束の強さ・条件・数値（9 つの種類、5 つと 4 つの手順、3 問、Node.js 22.17 以上、10 分、2026 年 10 月など）と、「できる」「しない」の範囲に、原文との違いは無かった。抜けと足しすぎも無かった。
- 売り文句（C1〜C12）は、一覧と「0.20.0 の公開に合わせた訳語の見直し」のとおりで、変えていない。変えたほうがよいものは無かった。
- 訳語は一覧のとおりだった。同じ日本語の訳がそろっていなかったのは「人が確かめる」の 1 か所だけで、言い回しの直しに含めた。

### 5.3. 意味の直し

| 節         | 辞書のキー                    | 原文                                                                       | 直す前                                                            | 直した訳                                                                      | 理由                                                                                                             |
| ---------- | ----------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Problems   | `debt.symptoms` 2 body        | 文書、実装、運用が少しずつ食い違っている。                                 | are gradually drifting apart.                                     | are slightly out of sync with one another.                                    | 原文は今の状態（少しずつずれている）で、離れていく途中という動きは言っていない                                   |
| GetStarted | `conversation.init.body` 3    | …と、空の projects が作られます。                                          | along with an empty set of projects.                              | along with an empty projects entry.                                           | 直す前は「プロジェクトの集まり」と読め、次の文の「プロジェクトは会話で作る」と紛れる。読みは「原文の読みの結論」 |
| NextSteps  | `links.commandReference.body` | register をはじめ、すべてのコマンドとオプションを調べられます。            | Look up all the commands and options, including register.         | You can look up all the commands and options, starting with register.         | 原文は「できる」で、指示ではない                                                                                 |
| Roadmap    | `introduction` 2              | そこから、…型による成果物の品質の管理へ広げていきます。                    | From there, it extends to planning and execution with schedule, … | From there, it goes on to expand into planning and execution with schedule, … | 原文はこれから広げていく動きで、直す前は今すでに及んでいるという状態に読めた                                     |
| Roadmap    | `craft.items` 3 body 2        | 型をどこまで手がかりにして成果物を作るかを決めます。                       | It decides how far to rely on kata …                              | You decide how far to rely on kata …                                          | 前の文（進め方を選びます）と同じ主体である。直す前は流が決めると読めた                                           |
| Supplement | `planMode.introduction` 1     | …判断と作業を検証できる形で残し、複数の agent に安全に実行させる台帳です。 | has multiple agents execute them safely.                          | has multiple agents execute the work safely.                                  | 実行させるのは作業で、them では判断も実行の対象に入る                                                            |

### 5.4. 言い回しの直し

| 節                         | 辞書のキー                 | 直す前                                                                             | 直した訳                                                                         | 理由                                                      |
| -------------------------- | -------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------- |
| ページ・ヘッダー・フッター | `meta.description` 2       | continuing to sharpen them as things change                                        | continuing to sharpen them in step with changes                                  | 「変更に合わせて」の訳を Roadmap の CSpE の定義とそろえた |
| Hero                       | `metaphorNote` 2           | of the amounts of debts or the like                                                | of debt amounts or the like                                                      | 不自然な複数形                                            |
| Problems                   | `answer.steps` 3 body 1    | to the next work                                                                   | to the next piece of work                                                        | work は数えない                                           |
| RegisterTypes              | `heading`                  | You can start from a small record                                                  | You can start with a small record                                                | 自然な前置詞。C12 の with one small record とも合う       |
| RegisterTypes              | `types.risk.body`          | concerns that have not occurred yet                                                | concerns that have not materialized yet                                          | concern は occur しない                                   |
| RegisterTypes              | `ticketNotes` 2-2          | todos that have an order …, and the later items are kept from being executed until | todos that have to go in order …, and execution of the later items is held until | 不自然な言い方                                            |
| Faq                        | `items.planMode.answer` 2  | …, and it and plan mode complement each other.                                     | …; the two complement each other.                                                | it and … が読みにくい                                     |
| Collaboration              | `steps` 4 title            | A person checks                                                                    | A person checks it                                                               | Roadmap の同じ原文「人が確かめる」の訳とそろえた          |
| Collaboration              | `steps` 4 body             | make improvements the next register items                                          | turn the improvements into the next register items                               | 「改善を行う」と読み違える                                |
| GetStarted                 | `command.fileTodo.body` 2  | of the PJR-XXXX displayed                                                          | for the PJR-XXXX that is displayed                                               | 不自然な言い方                                            |
| Roadmap                    | `introduction` 1           | the entrance for handling                                                          | the entry point for handling                                                     | entrance は建物の入口の語                                 |
| ToolFit                    | `rows` 2 tool              | Plans of agents                                                                    | Agent plans                                                                      | 不自然な言い方                                            |
| ToolFit                    | `rows` 4 relationship      | The register is on the side of keeping decisions                                   | The register's part is keeping decisions                                         | on the side of は「味方する」と読める                     |
| ToolFit                    | `githubIssues.strengths` 2 | bring what was discussed there to a granularity                                    | break what was discussed there down to a granularity                             | 粒度を細かくする動きが伝わる言い方にした                  |

### 5.5. 原文の読みの結論

- 「判断の経緯と成果物のつながり」: 「判断の経緯」と「成果物」の間のつながりと読む。今の訳のままでよい。「A と B のつながり」は 2 つの間のつながりを言う形で、同じページの「意図を、成果物につなぐ」「判断と成果を、次につなぐ」とも合う。「成果物のつながり」という別のものは、この文までに出てこない。
- 「空の projects」: 設定（`.specdojo/specdojo.config.json`）の `projects` の項目が空で作られることと読む。同じ節のコメントが `projects.prj-0001` を設定の項目として書いていること、次の文が人の作るものを片仮名の「プロジェクト」と書き分けていることが根拠である。訳は an empty projects entry に直した。0.20.0 の init の実際の出力は、手元の版が 0.19.1 のため確かめていない。
- 「規模と依存関係の管理」: 「規模」と「依存関係の管理」の 2 つか、「規模と依存関係」の管理かは、原文だけでは決まらない。今の訳 managing scale and dependencies は、どちらの読みでも主張の中身（数の多さと依存関係の扱いは相手が強い）が変わらないため、そのままにした。

### 5.6. 迷って決めた点

- 言語の指定は、`GetStarted.astro` で表示する言語を見て付けることにし、`ja.ts` にキーを足さなかった。コマンドとオプションは辞書に置かず部品に置く、という今の分け方に合わせた。位置はコマンドの末尾にした。
- 足した 1 文は、`--yes` を説明する文の直後に置いた。何のための指定かを、コマンドを読む前に分かるようにするためである。
- 文字の大きさは、Tailwind のテーマの変数を `html[lang="en"]` で上書きする形にした。部品の class を変えずに済み、日本語のページの CSS の値は変わらない。上書きは `@layer base` に置いたため、テーマの層より後に効く。字間と太さは完了条件に無いため変えていない。
- `hero.background` の「引き継ぐ」は hand over のままにした。「引き継ぎ」（名詞）は handoff と決まっているが、動詞は訳の項目で hand over と決め、利用者が試訳を確かめているためである。
- `roadmap.craft.closing` の「目的に合った流れで」は、原文が「流」ではなく「流れ」である。訳は the Ryu that suits the purpose で、型・技と並ぶ文のため「流」の意味と読んだ訳のままにした。原文が「流」の書き誤りかどうかは、原文だけでは決まらない。利用者に確かめ、「流れ」が正しければ訳を the flow that suits the purpose に直す。
- an empty projects entry の entry は、英語の文として成り立たせるために補った語である。

### 5.7. CHANGELOG の文案

区分は「追加」とする。[[prj-0002:pjr-zjkm-lp-english-rest]] の文案（英語のページを加えた 1 行）に、次の 1 行を足す。

- 英語のページは、本文の文字を一段大きくし、コマンドだけで始める手順の `init --yes` の例に `--kata-locale en` を付けて、画面と型が英語になるようにしました。

### 5.8. 残課題

- format-check・lint-md・lint-ts・typecheck・build は、完了条件のとおり executor では流していない。親の検証で確かめる。
- 作業 No.4（統合の後の確かめ）は orchestrator が行う。文字が大きくなったため、幅 320px と 390px のタブのボタン・provider の表・PDCA の表・会話の吹き出しを特に見る。コマンドは 1 行が長くなったが、コードの枠は横にスクロールする。
- 「流れ」の読みを利用者に確かめる（「迷って決めた点」）。
- 作業用のファイル `tmp/pjr58bc-edit.py` が project の worktree に残っている。使っておらず、削除の操作が許可されなかった。`tmp/` は commit の対象外である。

### 5.9. 統合の後の確かめ（orchestrator、2026-12-25）

- 統合の後に 2 点を直した（specdojo-lp の a88d0d0）。`--kata-locale en` が横スクロールに隠れていたため、英語のページの init の例を 2 行に分けた。足した 1 文が次の文の This の指すものをずらしていたため、その文の後ろへ移した。
- 直した後の `develop`（f5abcde）で `format:check`・`lint:md`・`lint:ts`・`typecheck`・`build` がすべて通った。
- 日本語のページの HTML は、読み込む CSS のファイル名のほかは変わっていない。本文の大きさも 16px・14px・12px のままだった。
- 日本語と英語のページで、要素の並びと数が一致した（2 行に分ける前の版で確かめた。分けた後も要素は増えない）。英語のページに日本語の文字は残っていない。
- 表示: 幅 1280px と 320px は、コマンドのタブを含む全体を画像で見た。390px は、ページの外へはみ出す要素がないことを測って確かめた。崩れはなかった。長いコマンドは枠の中で横にスクロールする。
- 320px では、最初の見出しの comprehension が枠の内側の余白へ少し出る。カードの中に収まり読めるため、直していない。
- 0.20.0 で英語のページの `init --yes`・`register add`・`build` を試し、画面と個票の型が英語になることを確かめた。会話の手順と `exec run` は試していない。

## 6. 関連ドキュメント

- [[prj-0002:pjr-z6nm-lp-english-version]]: 親の項目。訳語の一覧の参照元
- [[prj-0002:pjr-zh97-lp-english-trial]]: Hero・Problems の訳と「原文と訳」の表
- [[prj-0002:pjr-zjkm-lp-english-rest]]: 残りの節の訳と「原文と訳」の表
