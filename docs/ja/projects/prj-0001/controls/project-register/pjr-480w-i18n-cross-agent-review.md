---
specdojo:
  id: prj-0001:pjr-480w-i18n-cross-agent-review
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
  registered_at: "2026-12-22T15:49:26Z"
  completed_at: "2026-12-22T16:24:33Z"
  conclusion: codex が英語版 4 件を原文と 1 文ずつ照合し、英語だけでも通読して直した。強さの誤り 1 件、意味と範囲の誤り 3 件などを直し、全件の英訳で使うレビューの手順の案を出した。
  derived_from:
    - PJR-CYHR
  depends_on:
    - PJR-MKCJ
---

# PJR-480W 直した英語版を、訳した agent と別の種類の agent がレビューする

## 1. 概要

codex が英語版 4 件を原文と 1 文ずつ突き合わせ、英語だけでも通し読みして直し、全件の英訳で使うレビューの進め方の案を出す

## 2. 入力

- 2026-12-23 に indie が、訳した agent と別の種類の agent によるレビューを提案した

## 3. 完了条件

訳した agent（claude）とは別の種類の agent（codex）が行う。先行の項目で直した英語版が対象で、cli の `feature/v0.20.0-i18n` で行う。

対象: `cli:docs/en/specdojo/` の `guides/ryu-guide.md`・`rulebooks/cdfd-rulebook.md`・`guides/register-operation-guide.md`・`rulebooks/pjr-rulebook.md`（原文は `cli:docs/ja/specdojo/` の同じパス）

- 原文との突き合わせ: 4 件の全文を 1 文ずつ照合し、意味・規則の強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
- 英語だけでの通し読み: 原文を見ずに全文を読み、英語の読み手が意味を取れない・取り違える箇所を直してある。直した後に原文と照合し、意味が変わっていない。
- 参照: 文書の中で名前を挙げている章が、英語版のある参照先に同じ見出しである。参照先の英語版がまだ無いものは一覧にして対応結果に書く。
- 訳語が用語集の `englishName` と翻訳標準に合っている。
- 見つけた食い違いを、文書ごとの表で対応結果に書く（原文、直す前の訳、直した訳、種類）。直さなかった判断も理由を付けて書く。
- 同じ種類の誤りが 2 件以上の文書にあるときは、翻訳標準か用語集に足すとよい決まりの案を対応結果に書く。
- 全件の英訳で使うレビューの進め方の案（1 件ごとに確かめること、確かめる順番、かかった量の目安）を対応結果に書く。
- 日本語の原文・`CHANGELOG.md`・保護された設定は変えない。`status` は draft のままにする。
- 構造の検査（`cli:tests/docs/specdojo/translations.test.ts`）・整形・lint が通る。全件のテストは報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                           | 担当 | 状態 | メモ                                     |
| --- | ---------------------------------------------- | ---- | ---- | ---------------------------------------- |
| 1   | 4 件を原文と 1 文ずつ突き合わせて直す          | DEV  | done | 全文照合・英語通読・修正後の再照合を実施 |
| 2   | 英語だけで通し読みして直す                     | DEV  | done | 全文照合・英語通読・修正後の再照合を実施 |
| 3   | 決まりの追加の案と、レビューの進め方の案を書く | DEV  | done | 全文照合・英語通読・修正後の再照合を実施 |

## 5. 対応結果

### 5.1. 実施範囲と結果

claude が翻訳した先行修正を codex がレビューした。CLI のタスク用ブランチ `exec/prj-0001-PJR-480W` の開始 HEAD は `20cb944d7e7b9d16b051c0c853e7c89ef8bd6758` で、ローカル `feature/v0.20.0-i18n` の先端と一致した。runner の worktree で作業し、ブランチの切り替えはしていない。

対象 4 件の本文・表・図のラベル・例を原文と文単位で照合し、英語だけでの通読と修正箇所の再照合を行った。以下の表は変更箇所の抜粋であり、対訳用語集ではない。数値・条件・例外・ID・コマンド・構造は保持した。日本語原文、翻訳標準、用語集、CHANGELOG、設定は変更していない。

| 対象（CLI の `docs/` からの相対パス）         | 日本語の行数 | 英語の行数 | 確認範囲                                                      |
| --------------------------------------------- | ------------ | ---------- | ------------------------------------------------------------- |
| `specdojo/guides/ryu-guide.md`                | 265          | 267        | 冒頭から第 5 章まで全文、表・図・コード例                     |
| `specdojo/rulebooks/cdfd-rulebook.md`         | 173          | 175        | 冒頭から第 7 章まで全文、0 件時の扱い・委譲境界を含む         |
| `specdojo/guides/register-operation-guide.md` | 784          | 786        | 冒頭から第 5.2 節まで全文、起票・承認・同期・復旧の例を含む   |
| `specdojo/rulebooks/pjr-rulebook.md`          | 261          | 263        | 冒頭から第 6 章まで全文、状態遷移・イベント・日時の規則を含む |

### 5.2. Ryu Guide の対比

| 原文（場所・抜粋）             | 直す前の訳                                                               | 直した訳                                                                               | 種類・判断                                                                                             |
| ------------------------------ | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| §1 参照先は次のように分けます  | whether to look in the Kata Guide, the approach Reference, or this guide | which of the Kata Guide, the approach Reference, and this guide to consult             | 英語通読: yes/no ではなく参照先を選ぶことを明示                                                        |
| §2.5 正本を 1 か所に定めて統合 | decide on one place as the authoritative source and consolidate them     | choose one location as the authoritative source and consolidate the descriptions there | 英語通読: 統合する対象と場所を明確化                                                                   |
| §4 review の照合範囲           | the range of checking in review                                          | the scope of checks during review                                                      | 英語通読: 照合範囲を自然な語順へ                                                                       |
| §4 未充足事項・改善指示に記録  | record it in the unmet matters and improvement instructions              | record the discrepancy among the unmet requirements and instructions for improvement   | 英語通読: it が内容・報告のどちらを指すかを解消                                                        |
| §2 タスク目的                  | Purpose of the task                                                      | 変更なし                                                                               | 用語 warning: ここは一般的な目的であり、列挙値の `intent` と同一視しない。同行の `intent` のキーは保持 |

### 5.3. CDFD Rulebook の対比

| 原文（場所・抜粋）                                              | 直す前の訳                                                         | 直した訳                                                                                 | 種類・判断                                                                          |
| --------------------------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| §2 起動条件と入力を受け、一つの業務上の出力または状態変化を生む | receives a start condition and inputs and produces                 | runs when its start condition is met, receives inputs, and produces                      | 英語通読: 条件をデータとして受信するという誤読を解消                                |
| §4 型・許可値・必須                                             | types, allowed values, and required status                         | types and allowed values … and for which fields are required                             | 意味: フィールドの必須性と文書の status を区別                                      |
| §6.2 0 件のときの完了も書く                                     | also write the completion for 0 items                              | also state the completion condition for the case of 0 items                              | 英語通読: 完了記録を書くのでなく、条件を書くことを明確化                            |
| §6.4 縦の線をプロセス…にします                                  | make processes … the vertical lines                                | use a vertical lifeline for each process …                                               | 英語通読: 図での対応を明示。担当を見出しに添える条件は保持                          |
| §6.4 起動するプロセスへの ⚡ 付きの点線の名前                   | make it the name of a dotted line with ⚡ to the process it starts | use it as the label of a dotted line marked with ⚡ that points to the process it starts | 英語通読: 矢印の行き先とラベルを区別                                                |
| §6.2 業務プロセスの完了条件                                     | Completion condition                                               | 変更なし                                                                                 | 用語 warning: 翻訳標準 §3 が業務にはこの訳を指定。タスクの done criteria へ変えない |

### 5.4. Register Operation Guide の対比

| 原文（場所・抜粋）                                                 | 直す前の訳                                                                                          | 直した訳                                                                                                | 種類・判断                                                                                           |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| §2.4 実行前に完了しているべき先行項目                              | preceding items that should be completed before execution                                           | preceding items that must be completed before execution                                                 | 強さ: 先行完了は推奨ではなく実行の必須条件                                                           |
| §2.7 不可逆・高リスク・framework schema 破壊的変更                 | irreversible, high-risk, or breaking changes to the framework schema                                | irreversible changes, high-risk changes, or breaking changes to the framework schema                    | 範囲: 前二者まで schema の変更だけに限定する読みを防止                                               |
| §3.2 人が個票の完了条件と変更範囲を確認した todo または issue だけ | only for a todo or issue whose done criteria and range of changes in the ticket a human has checked | only for a todo or issue after a human has checked the done criteria and scope of changes in its ticket | 英語通読: 確認する人・対象・承認の順を明示                                                           |
| §5.1.5 commit が hook で失敗し、変更を戻せたとき                   | the commit failed in a hook and the changes were returned                                           | the commit failed in a hook and the changes were rolled back                                            | 英語通読: 変更の受け渡しではなく復元を表す                                                           |
| §5.2 実行中の run・queue・routine が無いとき                       | no running run, queue, or routine                                                                   | no run, queue, or routine is running                                                                    | 英語通読: 重複した語と係り先を整理。手順 1 も同じ修正                                                |
| §2.1 担当や期限が未定なら `_TODO_`                                 | leave `_TODO_` instead of a blank                                                                   | 変更なし                                                                                                | 原文の論点: PJR Rulebook §4.3 は未定キーを省略する規則。訳でどちらかに統一せず、原文整合を後続で判断 |

### 5.5. PJR Rulebook の対比

| 原文（場所・抜粋）                            | 直す前の訳                                                                                                   | 直した訳                                                     | 種類・判断                                                                                                            |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| §3 型・許可値・必須                           | types, allowed values, and required status                                                                   | types and allowed values … and for which fields are required | 意味: CDFD と同じ必須性の誤読を解消                                                                                   |
| §4.4 起票と…終端は瞬間として記録              | Record filing, and ending … as an instant, and save them                                                     | Record filing and ending … as instants, and save them        | 英語通読: それぞれの日時を保存する複数形に統一                                                                        |
| §5.3.1 後続作業の要否を判断できる             | whether follow-up work is needed can be judged                                                               | it is possible to determine whether follow-up work is needed | 英語通読: 不自然な受動態を解消                                                                                        |
| §4.3 別 project の循環を記帳前と build で拒否 | circular dependencies, including those across projects, are refused before recording and in `register build` | 変更なし                                                     | 原文の論点: 運用ガイド §2.4 は別 project の参照不足を build の warning とする。訳で検証範囲を推測して補わず原文を保持 |

### 5.6. 章参照と未翻訳の参照先

英語版が存在する参照先の章名を照合した。対象間では Ryu の `Proceeding without a deliverable catalog`、PJR の `Ending without going through intermediate statuses`・`Transition criteria for the ticket status`・`Generated list and derived views`、Register の `Checking the overall plan` が一致する。英語版 exec ガイドの `Choosing an execution path`・`Creating and revising deliverables and kata from a register todo with approach`・`Review after register integration and automatic close`・`Joining a running register worktree execution later` も一致した。本文中の同一文書の章名にも不一致はない。章名の変更は行っていない。

本文の wikilink で参照するが英語版のない文書は次のとおり。表示名は将来の訳を確定するものではなく、英訳追加時に実際の見出しと再照合する。例示の `[[id]]` は参照先一覧から除いた。

- `guides/ryu-guide.md`: [[specdojo:approach-reference]], [[specdojo:command-reference-grade]], [[specdojo:command-reference-register]], [[specdojo:dct-rulebook]], [[specdojo:kata-guide]], [[specdojo:plan-result-lifecycle-guide]], [[specdojo:practice-system-composition-guide]], [[specdojo:review-guide]], [[specdojo:schedule-design-guide]], [[specdojo:specdojo-overview-guide]], [[specdojo:waza-guide]]。
- `rulebooks/cdfd-rulebook.md`: [[specdojo:cdfd-d2-rulebook]], [[specdojo:cdfd-d2-sequence-rulebook]], [[specdojo:cdfd-mermaid-rulebook]], [[specdojo:cdfd-mermaid-sequence-rulebook]], [[specdojo:cdfd-overview-rulebook]], [[specdojo:document-metadata-standard]]。
- `guides/register-operation-guide.md`: [[specdojo:branch-workflow-guide]], [[specdojo:command-reference-orchestrator]], [[specdojo:command-reference-register]], [[specdojo:exec-config-guide]], [[specdojo:exec-watch-guide]], [[specdojo:exec-worktree-guide]], [[specdojo:git-branching-standard]], [[specdojo:specdojo-config-reference]], [[specdojo:timeline-design-guide]]。
- `rulebooks/pjr-rulebook.md`: [[specdojo:command-reference-register]], [[specdojo:document-metadata-standard]], [[specdojo:imp-business-rulebook]]。

### 5.7. 共通ルールの追加案

翻訳標準への提案（本タスクでは標準を変更しない）:

- CDFD §4 と PJR §3 で共通する「必須」の説明では、文書成熟度の `status` と紛れる `required status` を避け、どのフィールドが必須か分かる文にする。用語集に別の対訳表を追加せず、既存の Required の説明として扱う。
- Ryu §4・CDFD §6.4・Register §3.2 に共通する、長い修飾句や代名詞は、行為者・対象・条件の係り先が一意になる語順にする。原文の各条件と例外を修正後に再照合し、自然さのために規則を削らない。
- 翻訳標準 §5 の強さは既に十分に定義されているため、should の禁止規則を重複追加しない。Register §2.4 のように、柔らかい「べき」でも実行を止める条件なら必須として検査する手順をレビューへ足す。

### 5.8. 全件に使うレビュー手順案と量の目安

1. 翻訳者と異なる種類の reviewer を割り当て、原文・訳文の版、翻訳標準、用語集を固定する。まず構造・版の検査で欠落や古い訳を分ける。
2. 1 文ずつ、表はセルごと、図・コードは日本語を訳した行ごとに照合する。主体、動作、必須・禁止・推奨・任意、only/例外、数値、対象範囲、抜け・追加を確認する。コマンドや ID は原文のままかも確認する。
3. 原文を閉じて英語版を冒頭から末尾まで読む。読者が行う操作・条件・出力を英語だけで説明できるかを確かめ、代名詞・修飾句・受動態・直訳による曖昧さを直す。その差分を原文に戻って照合する。
4. 本文で名前を挙げた章を参照先の英語見出しと照合する。未翻訳の参照先は一覧へ残し、英訳追加時の再照合対象とする。用語 warning は文脈を読んで採否と理由を記録する。
5. 整形、Markdown lint、構造検査を行い、差分を確認する。文書ごとの対比表に原文・修正前後・種類・変更しない理由を残す。複数文書で再発した誤りだけを共通ルール案へ集約する。翻訳者へ修正を戻した場合も reviewer が差分を再確認する。

今回の作業量は日本語 1,483 行・英語 1,491 行の 4 件で、文単位照合 1 巡と英語通読 1 巡、変更箇所の再照合、参照先調査を行った。行数はコード・空行・frontmatter を含む規模の目安であり、文数ではない。時間・token 使用量の計測はしていない。次回の計画値として、日本語 200〜300 行の 1 件に照合 30〜45 分、英語通読 15〜25 分、参照・検証・記録 15〜20 分の計 60〜90 分を仮置きする。784 行の Register ガイドのような操作例の多い文書は節単位に分け、約 3 件分を確保する。次の 3 件で実測し、予算と割り当て単位を更新する。

### 5.9. 検証と申し送り

- 対象 4 件への `translation-structure` は error 0 件、warning 2 件。warning の判断は §5.2・§5.3 に記録した。
- 構造テスト `cli:tests/docs/specdojo/translations.test.ts` の実行は親 runner の `cli:test-docs` に委ねる。executor は同じ検査を重複実行しない。整形・対象限定の Markdown lint の結果は executor evidence に記録する。
- カタログ検証は終了コード 0。対象外の成果物参照不足・未宣言 sample の warning が出た。設定やカタログは変更していない。
- 未翻訳の参照先は §5.6 の一覧を使い、各英語版が追加されたときに章名を照合する。原文の未定値・他 project 検証の整合は §5.4・§5.5 を日本語側の見直し材料とする。
- CHANGELOG に書く事項: 英語ガイド・作成ルール 4 件のクロス agent レビューによる、実行前提条件・必須性・修飾範囲・読みやすさの修正。

## 6. 関連ドキュメント

- [[prj-0001:pjr-mkcj-i18n-readability-fixes|先行の訳し分けと読みやすさの修正]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:ryu-guide|流（進め方）ガイド]]
- [[specdojo:cdfd-rulebook|概念データフロー図（プロセスグループ別）作成ルール]]
- [[specdojo:register-operation-guide|登録簿運用ガイド]]
- [[specdojo:pjr-rulebook|プロジェクト登録簿 作成ルール]]
