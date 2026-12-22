---
specdojo:
  id: prj-0001:pjr-xnxm-i18n-ready-review-03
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
  registered_at: "2026-12-22T16:28:58Z"
  completed_at: "2026-12-22T20:24:43Z"
  conclusion: 第 03 組の英語版を Codex が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-XNXM ready の英語版を別の種類の agent がレビューする（第 3 組／12）

## 1. 概要

claude が訳した第 3 組の 5 件を、codex が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、訳した agent と別の種類の agent によるレビューを提案した

## 3. 完了条件

第 3 組の英訳（同じ番号の「英訳する」の項目）が cli の `feature/v0.20.0-i18n` に入った後に行う。原文は `cli:docs/ja/` の同じパス。

- 次の 5 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/guides/kata-guide.md`
  - `cli:docs/en/specdojo/guides/orchestrator-operation-guide.md`
  - `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`
  - `cli:docs/en/specdojo/guides/practice-system-composition-guide.md`
  - `cli:docs/en/specdojo/guides/review-guide.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                         |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------ |
| 1   | 5 件を原文と文単位で照合する                 | DEV  | done | 表はセル、図・コードは翻訳行ごとに照合し、意味・条件・対象・時点を修正                                       |
| 2   | 英語だけで全文を通読し、修正差分を再照合する | DEV  | done | 読みやすさのみの修正 14 件、用語の修正 4 件、コード構造の修正 1 件                                           |
| 3   | 参照・用語・構造を確認し、結果を記録する     | DEV  | done | 英語見出しを照合。構造検査はエラー 0 件、文脈上採用しない用語警告 2 件。構造テストと lint は親 runner が実行 |

## 5. 対応結果

### 5.1. 範囲と方法

claude が訳した第 3 組を codex がレビューした。CLI の開始 HEAD とローカル `feature/v0.20.0-i18n` はともに `4acd4d9f8c97755e61d3df3dcdcb2498f09e61c7`。runner のタスク worktree で作業し、ブランチは切り替えていない。

[[prj-0001:pjr-480w-i18n-cross-agent-review|PJR-480W のレビュー手順]] に従い、次の全文を原文と文単位、表はセル単位、図・コードは訳した行単位で照合した。その後、英語だけで全文を通読し、修正箇所を原文に戻って再照合した。主体・動作・規則の強さ・条件・例外・数値・範囲・抜け・追加を確認した。意味の修正は 6 件で、強さだけの修正はない。

| 対象（`cli:docs/en/specdojo/guides/` 配下） | 日本語行数 | 英語行数 | 読みやすさだけの修正件数 |
| ------------------------------------------- | ---------- | -------- | ------------------------ |
| `kata-guide.md`                             | 314        | 279      | 4                        |
| `orchestrator-operation-guide.md`           | 241        | 243      | 5                        |
| `plan-result-lifecycle-guide.md`            | 529        | 531      | 2                        |
| `practice-system-composition-guide.md`      | 117        | 119      | 2                        |
| `review-guide.md`                           | 517        | 519      | 1                        |

行数は空行・frontmatter を含む開始時の規模。読みやすさは置換箇所ごとに数え、見出しとそれを指す参照の変更も各 1 件とする。意味・用語・構造の修正はこの件数に含めない。日本語原文、用語集、翻訳標準、CHANGELOG、設定、対象外の文書は変更していない。英語版の `status: draft` と `translated_from` は保持した。

### 5.2. 意味・範囲の修正

以下は変更箇所の抜粋であり、用語の正本を増やす対訳表ではない。

| 対象・箇所                | 原文                                                                                                                         | 直す前の訳                                                                                                                                                                                         | 直した訳                                                                                                                                                                                                    | 種類・理由                                        |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Kata §2 recipe の作成条件 | 規約を満たすだけでは品質を担保できず、書き手による品質差、浅い内容になりやすい、レビューで同じ指摘が繰り返される、のいずれか | any of the following applies: satisfying the conventions alone does not ensure quality, so quality differs by writer; the content tends to be shallow; or the same findings are repeated in review | satisfying the conventions alone does not ensure quality and at least one of the following applies: quality differs by writer; the content tends to be shallow; or the same findings are repeated in review | 範囲: 品質を担保できない前提を列挙全体へ掛ける    |
| Kata §4                   | 利用者の `kata_authority` に属する独自 kata                                                                                  | an original kata                                                                                                                                                                                   | a custom kata                                                                                                                                                                                               | 意味: 未変更の原本と利用者独自の kata を区別      |
| Orchestrator §4           | claim の runner PID の終了を確認                                                                                             | confirms the end of the runner PID of the claim                                                                                                                                                    | confirms that the runner process identified by the claim’s PID has ended                                                                                                                                    | 主体: 終了を確認する対象は PID の示すプロセス     |
| Plan/result §3.2          | 参照先が欠けている場合                                                                                                       | When the reference is missing                                                                                                                                                                      | When the referenced file is missing                                                                                                                                                                         | 対象: 参照表記ではなく参照先ファイルの欠落        |
| Plan/result §3.3          | 終了時の `specdojo` frontmatter について…確認                                                                                | for the `specdojo` frontmatter at the end, confirms                                                                                                                                                | when the agent finishes, checks the `specdojo` frontmatter to confirm                                                                                                                                       | 時点: ファイル末尾の配置と取り違えないようにする  |
| Review §2.4.1             | 削れる箇所が minor 以上の finding で示されなければ note に下がります                                                         | unless a finding of minor or higher shows a place that can be cut, it is lowered to note                                                                                                           | unless a finding of minor or higher shows a place that can be cut, the size finding is downgraded to note                                                                                                   | 対象: score ではなく大きさの finding の扱いを明示 |

用語の修正は Orchestrator の表の `Model` を `Agent model`（1 件）、Review の表の `What is judged` を `Assessment target`（2 件）、本文の `size metric` を `size indicator`（1 件）へ合わせた。Review §3 のコード図は、日本語を含まない行の括弧を原文の全角括弧へ戻し、構造エラーを解消した。

### 5.3. 参照と日本語の確認

英語版が存在する参照先の章名を照合した。Kata から Ryu の `When to use this guide and the Kata Guide`・`How to maintain kata`、exec の `Creating and revising deliverables and kata from a register todo with approach`、Composition から Kata の `Supplementary files of kata`・`Conditions for creating and revising kata`、Plan/result から exec の `Comparing agents with the same plan`・`Returning a completed task to todo`・`Re-executing a completed task`、Review から Plan/result の `run ID` は一致する。同一文書内の章名も照合し、Orchestrator §2.1 の読みやすさの変更は参照側へ反映した。

未翻訳の本文はない。Plan/result §3.2 の 2 行に残る `共通規約`（説明中の再掲を含む計 3 出現）は保存形式の固定文字列であり、翻訳標準 §6 に従い保持した。Review の全角括弧は日本語本文ではなく、コードの非翻訳行の保持である。

英語版のない参照先は次のとおり。これらの英訳追加時に、章名と表示名を再照合する。例示の文書 ID は除いた。

- `kata-guide.md`: [[specdojo:specdojo-overview-guide]]、[[specdojo:command-reference-register]]、[[specdojo:id-and-file-naming-standard]]、[[specdojo:command-reference-setup]]、[[specdojo:sample-authoring-standard]]、[[specdojo:specdojo-philosophy]]、[[specdojo:rulebook-authoring-standard]]、[[specdojo:pm-review-viewpoints]]、[[specdojo:schedule-design-guide]]、[[specdojo:schedule-operation-guide]]、[[specdojo:approach-reference]]。
- `orchestrator-operation-guide.md`: [[specdojo:waza-guide]]、[[specdojo:exec-watch-guide]]、[[specdojo:orchestrator-skill-guide]]、[[specdojo:exec-config-guide]]、[[specdojo:command-reference-orchestrator]]、[[sysd-orchestrator-agent-settings]]、[[specdojo:specdojo-config-reference]]、[[specdojo:skill-reference]]、[[specdojo:command-reference-setup]]、[[sysd-antigravity-agent-settings]]、[[specdojo:git-branching-standard]]、[[specdojo:command-reference-exec]]。
- `plan-result-lifecycle-guide.md`: [[specdojo:command-reference-grade]]、[[specdojo:schedule-design-guide]]、[[specdojo:record-event-versioning-guide]]、[[specdojo:command-reference-deliverables]]、[[specdojo:approach-reference]]、[[specdojo:exec-human-finalize-recipe]]、[[specdojo:exec-human-finalize-standard]]、[[specdojo:command-reference-register]]、[[specdojo:pm-review-viewpoints]]、[[specdojo:exec-config-guide]]。
- `practice-system-composition-guide.md`: [[specdojo:specdojo-overview-guide]]、[[specdojo:approach-reference]]、[[specdojo:waza-guide]]、[[specdojo:id-and-file-naming-standard]]、[[specdojo:document-metadata-standard]]、[[specdojo:specdojo-config-reference]]。
- `review-guide.md`: [[specdojo:pm-review-viewpoints]]、[[specdojo:needs-to-implementation-philosophy]]、[[specdojo:rulebook-authoring-standard]]、[[specdojo:command-reference-grade]]、[[specdojo:schedule-design-guide]]。

### 5.4. 共通ルール案と原文側の疑義

翻訳標準への追加案（標準自体は変更しない）:

- Kata の `original kata`、Plan/result の `reference`、Review の `it` のように、原文で対象が定まる語を別の対象にも読める英語へ置き換えない。修正前後で「どの実体にどの動作を行うか」を名詞で言い直して確認する。
- Orchestrator の `Model`、Review の `What is judged` は、対応する用語集の定義と表の意味を照合してから列名を確定する。warning を消すためだけに、異なる意味の定義を当てはめない。

原文側で判断が必要な点（翻訳では補わず保持）:

| 原文の箇所               | 疑義                                                                                                                         | 次のアクション                                                       |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Orchestrator §2.3        | 「agy 1.4.12 以上と、同じ版の specdojo」の「同じ版」が何と同じか不明。独立した製品の版番号を同一にする読みがある             | 原文の保守者が互換性の条件を確認し、日本語を明確にしてから英語へ反映 |
| Plan/result §1.4 と §2.2 | run 外の記録も 8 桁の乱数とする総則に対し、Job の run の識別子は 12 桁のハッシュとする。総則の適用範囲・例外が読み取りにくい | 原文の保守者が §1.4 の「同じ規則」の範囲を明示するか判断             |

残る用語警告は 2 件。Orchestrator の「位置づけ」は agent の役割や plan モードの扱いであり、用語集の `position in the documentation`（成果物と他の文書の関係を示す章）ではない。Composition の「担当」はガイドの扱う範囲であり、用語集の `owner`（人・ロール）ではない。ともに意味を保つため修正しない。

### 5.5. 検証と申し送り

- 対象 5 件の `translation-structure` は修正後エラー 0 件、warning 2 件、終了コード 0。初回の Review のコード行エラーは解消した。
- 変更した 6 件を Prettier で整形した。カタログ検証は終了コード 0。対象外の成果物の参照不足と未宣言 sample の警告は残る。実行コマンドは executor evidence に記録する。
- Markdown・frontmatter・図の lint と `cli:tests/docs/specdojo/translations.test.ts` は親 runner の検証へ委ねる。同じ検査を executor では重複実行しない。
- 共通ルール案、原文側の疑義、未翻訳参照先の再照合を後続へ申し送る。result への転記は reporter と runner が行う。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|レビュー手順と先行結果]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:kata-guide|型の活用ガイド]]
- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]
- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]
- [[specdojo:practice-system-composition-guide|型の構成ガイド]]
- [[specdojo:review-guide|レビューガイド]]
