---
specdojo:
  id: prj-0001:pjr-fraw-i18n-exec-templates-review
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-23T13:00:58Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-23T18:06:37Z"
  conclusion: 指示書の英語版 43 件とレビューの観点をレビューし、意味の誤り 6 か所と読みにくい文を直した
  derived_from:
    - PJR-CYHR
---

# PJR-FRAW agent への指示書の英語版を別の agent がレビューする

## 1. 概要

英訳した指示書とレビューの観点の一覧を、原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- 2026-12-23 に indie が、0.19.3 を出さずに 0.20.0 を目指し、agent への指示書も 0.20.0 で英語にすることを承認した
- 訳すのは opus、レビューは fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 43 件とレビューの観点の一覧の英語版を対象にする。
  - `cli:docs/en/specdojo/exec-templates/xep-bootstrap-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-catalog-planning-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-common-conventions-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-condense-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-cross-deliverable-dedup-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-draft-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-freeform-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-fully-guided-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-job-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-recipe-authoring-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-recipe-guided-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-recipe-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-register-investigate-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-register-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-retrofit-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-rulebook-authoring-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-rulebook-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-sample-authoring-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-sample-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-strategy-planning-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-template-authoring-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-template-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-condense-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-cross-deliverable-dedup-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-human-bootstrap-finalize-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-human-draft-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-human-finalize-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-template.md`
  - `cli:docs/en/specdojo/exec-templates/xp-common-conventions-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-common-conventions-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-freeform-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-fully-guided-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-job-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-recipe-guided-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-recipe-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-register-post-run-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-retrofit-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-rulebook-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-sample-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-template-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrr-template.md`
- 原文と 1 文ずつ（表と YAML は項目ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
- 原文を見ずに英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。原文の側の誤りは直さずに一覧に書く。
- 見出しがコードの対応の表と同じで、差し込みの目印の数と綴りが原文と同じである。agent が英語の指示だけで、日本語の指示と同じ作業と報告をできるかを確かめている。
- 日本語の原文 `cli:docs/ja/` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ                                                             |
| --- | -------------------- | ---- | ---- | ---------------------------------------------------------------- |
| 1   | 原文と照合する       | DEV  | done | 43 件と観点一覧を照合し、意味・範囲・抜けの食い違い 6 件を直した |
| 2   | 英語だけで読んで直す | DEV  | done | 取り違えやすい言い回しを直し、直した文を原文と照合し直した       |

## 5. 対応結果

### 5.1. 実施内容

- `cli:docs/en/specdojo/exec-templates/` の 43 件と `cli:docs/en/specdojo/defaults/pm-review-viewpoints.yaml`（28 観点の `title` と `check`）を、`cli:docs/ja/` の原文と 1 文ずつ（表と YAML は項目ごとに）照合した。内容が同じ組（authoring 4 件、maintenance 系、review plan 系）は、英語どうし・日本語どうしの差分が対応することも確かめた。
- 英語だけで通読し、取り違えやすい箇所を直した。直した文は原文と照合し直した。
- 英語版 25 件と観点一覧 1 件を変更した。残りの 18 件は直す箇所がなかった。
- 見出しは `cli:src/shared/document-headings.ts` の対応の表と同じである。個票の章の名前（`Inputs`、`Work items`、`Results`、`Done criteria`）は `cli:src/register/ticket-headings.ts` と同じである。
- 差し込みの目印（`_FRONTMATTER_` などの大文字の目印と HTML コメント）は、43 件すべてで目印を含む行の数が原文と同じであり、綴りは照合の通読で原文と同じことを確かめた。行数と行ごとの構造（見出し・箇条書き・表）も原文と対応している。
- 英語の指示だけで同じ作業と報告ができるかは、plan ごとに、読む資料の範囲、してよい変更、記録先の章の名前、報告の項目（`handoff`、`condense_records`、`verdict` の 6 値）、異常終了の条件と標準エラー出力の書式が原文と同じ内容になっていることで確かめた。実際の agent の起動による確認は行っていない。
- 日本語の原文、用語集、翻訳標準、`CHANGELOG.md`、保護された設定は変えていない。

### 5.2. 意味・強さ・範囲の誤りの直し

| No  | ファイル                             | 原文                                                                                   | 直す前                                                                                                                                        | 直した訳                                                                                                                                          |
| --- | ------------------------------------ | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `xer-condense-template.md`           | 内容・決定・完了条件の意味および必須情報を維持した確認結果を書く                       | confirming that the content, the decisions, the meaning of the done criteria, and the required information are preserved                      | confirming that the meaning of the content, decisions, and done criteria, and the required information, are preserved                             |
| 2   | `xer-condense-template.md`           | 場所は修正前の見出し・行・引用、種類は 5 種類                                          | The place is the heading, line, and quotation before the change. The kind is one of the five kinds.                                           | The place is the heading, line, or quotation before the correction. The category is one of the five categories.                                   |
| 3   | `pm-review-viewpoints.yaml`          | 公開してよい情報だけで構成され、最終判断と説明責任を人間の PO が担う前提になっているか | Does it consist only of information that may be published, on the premise that a human PO makes the final decision and is accountable for it? | Does it consist only of information that may be published, and does it assume that a human PO makes the final decision and is accountable for it? |
| 4   | `xrp-common-conventions-template.md` | 各値は検証・受入観点と一対一に対応する                                                 | corresponds one-to-one to an acceptance viewpoint                                                                                             | corresponds one-to-one to a verification and acceptance viewpoint                                                                                 |
| 5   | `xep-recipe-maintenance-template.md` | それらが良い内容の作成に役立っているかを見直す                                         | revisit whether they help in creating good content                                                                                            | revisit whether the questions, viewpoints, steps for going deeper, and review viewpoints help in creating good content                            |
| 6   | `xep-retrofit-template.md`           | 列挙外のコードを根拠に追加する必要がある場合は、変更せず未確認範囲として記録する       | do not change anything, and record it in the result as scope not checked                                                                      | do not change the list, and record it in the result as scope not checked                                                                          |

- 1 は「意味」のかかる範囲、2 は「・」の並びと種類の語（同じ段落で Kata の `kind` と紛れる。`xep-condense-template.md` の category にそろえた）、3 は 2 つ目の条件が前提に読めて検査の対象から外れていた点、4 は「検証」の抜け、5 は代名詞が直前の「成果物・review result・慣行」を指して読める点（ほかの maintenance 3 件は訳で補ってあった）、6 は「何も変えない」と読めて成果物の更新まで止まる点を直した。

### 5.3. 英語だけで読んで直した言い回し

- `xp-common-conventions-template.md`: 表のセルの説明の `fixes it that way`（修理すると読める）を `makes the broken layout permanent` にした。親の検証と同じコマンドの対象限定版を足さない文を `a limited-target run of a command that a parent validation runs` にした。
- `xep-template.md`・`xep-fully-guided-template.md`・`xep-bootstrap-template.md`・`xep-draft-template.md`・`xep-freeform-template.md`・`xep-recipe-guided-template.md`: `do not elaborate the content of each role in the deliverable` を `do not build the content that belongs to each of those roles into the deliverable` にした。
- `xep-fully-guided-template.md`・`xep-draft-template.md`・`xep-recipe-guided-template.md`: `the current behavior whose approval has a basis` を `the current behavior that has a basis for its approval` にした。
- `xep-template.md`: rulebook への不適合を直す範囲の文を、必須要素・禁止事項・章構成のどれも rulebook のものと読めるように直した。
- `xep-fully-guided-template.md`: 記録先の箇条書きの `the places you left as they are without making them concrete with the reasons` を `the places where you held back from making details concrete, with the reasons` にした。
- `xep-sample-maintenance-template.md`: `meets the required items and prohibited content` を、必須項目を満たし禁止事項に触れない、と読める文にした。
- `xep-condense-template.md`: `When you run on your own` を `In a standalone run` にした。
- `xep-cross-deliverable-dedup-template.md`: 記録の箇条書きの `into which details were consolidated or changed` を `whose details were consolidated or changed` にした。
- `xrp-template.md` と review plan 8 件（fully-guided・recipe-guided・freeform・retrofit・maintenance 4 件）: `Compare the done_criteria ... as the done criteria of this task` を `Check the task against the done_criteria ..., as the done criteria of this task` にした。
- `xrp-template.md`・`xrp-retrofit-template.md`: 対応記録の区分を `xep-retrofit-template.md` の語（match・gap・not confirmable・not checked）にそろえた。
- `xer-human-bootstrap-finalize-template.md`・`xer-human-finalize-template.md`: `send it back to the draft` を approach の名前として `send it back to draft` にした。前者は `chapter structure`・`judgment criteria` をほかの雛形の `section structure`・`assessment criteria` にそろえた。

### 5.4. 原文の側の気づき（直していない）

- `xep-retrofit-template.md` の進め方 2 の「変更せず」に目的語がなく、一覧を変えないのか成果物を変えないのかが読み取れない。訳は一覧と解した。
- maintenance 4 件と `xep-bootstrap-template.md` の「再評価で構造・整合性が劣化していないことを確認する」は、executor が再評価を起動するのか、後の再評価に任せるのかが読み取れない。訳は原文の曖昧さを残した。
- recipe・sample・template の maintenance の手順 4 の「それらが」は、直前の「複数の成果物・review result・対象領域の慣行」を指して読める。手順 1 で挙げた項目を指すなら、rulebook の版と同じく名前を書くと紛れない。
- `xrp-common-conventions-template.md` の `changed-during-review` の行は、verdict の値を選ぶ表の中で「verdict を確定せず」と書いている。
- `xp-common-conventions-template.md` の要点と検査表は `docs/ja/projects/`・`docs/ja/specdojo/templates/` などの日本語の置き場だけを挙げている。英語の置き場（`docs/en/`）を使う project で同じ行が当てはまるかは原文から読み取れない。訳はパスを変えていない。

### 5.5. CHANGELOG に書く事項

- agent への指示書の英語版（exec plan・result の雛形 25 件）とレビューの観点の一覧の英語の文を、原文との照合と英語だけの通読で見直した。見出しと差し込みの目印は変えていない。

### 5.6. 検証と残課題

- `npx prettier --check` を英語版の雛形の置き場と観点一覧に流し、すべて整形済みだった。
- 直した言い回しの直す前の文を `cli:src` と `cli:tests` で検索し、テストが参照していないことを確かめた。
- Markdown の lint、見出しの対応のテスト（`cli:tests/src/shared/document-headings.test.ts`）を含む単体テストは親の検証に任せる。
- `cli:src/shared/messages/en.ts` の 89 行目に、直した言い回しと同じ `do not elaborate the content of each role` がある。対象の 43 件の外のため変えていない。
- 目印の数は `grep` による行の数と通読で確かめた。作業用のスクリプト `tmp/fraw-check.mjs`（project の worktree）は実行も削除も承認待ちになり、残っている。

## 6. 関連ドキュメント

- [[specdojo:pm-review-viewpoints]]: レビューの観点の一覧の原文。
- [[specdojo:ryu-guide]]、[[specdojo:kata-guide]]: 雛形が章の名前で参照する先。英語版の章の名前（`How to maintain kata`、`Conditions for creating and revising kata`）と一致することを確かめた。
- `cli:docs/ja/specdojo/standards/translation-standard.md`: 翻訳標準。
- PJR-CYHR: 派生元の項目。
