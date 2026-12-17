---
specdojo:
  id: prj-0001:xrr-t-doc-grade-1216-h94s-20261217t044505z-4377e081
  type: exec-result
  task_id: T-DOC-GRADE-1216-H94S
  mode: review
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-H94S/20261217T044505Z-4377e081/plan.md
  started_at: "2026-12-17T04:45:17.685Z"
  completed_at: "2026-12-17T10:50:18.080Z"
  agent: opus-review-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/docs-structure-guide.md
---

# Review Result

## 1. 評価結果の確認

評価結果は現在の本文に対して最新である。対象は `cli:docs/ja/specdojo/guides/docs-structure-guide.md`（`--target deliverable`）。 実行した確認と結果は次のとおり。 - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/docs-structure-guide.md --changed-only`: 開始時と判定直前の 2 回とも出力なし - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/docs-structure-guide.md --dependency-changed`: 開始時と判定直前の 2 回とも出力なし - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/docs-structure-guide.md --incomplete`: 開始時に実行し出力なし executor は、評価結果の `content_hash` が実ファイルの SHA-256（`fbf5a899…ed5fa`）と一致することも確認した。 grade の `verdict` は `needs-work`、`score` は 90、finding は blocker 0 / major 1 / minor 10 / note 0。

## 2. 判断根拠

- `done_criteria` は grade の判定で 4 件中 DC-003 の 1 件だけが充足し、DC-001・DC-002・DC-004 が未充足である。このため verdict は `incomplete` とする。
- DC-002 は、別リポジトリ構成のプロダクト文書では使えない `deliverable trash` を移動手段として案内しているため未充足である（F001、F008）。executor は `src/deliverable/trash.ts` と命名標準でこれを確認した。
- DC-004 は job checkpoint seed の説明の再掲（F003）、DC-001 は guide 内での規範の定義（F009）が理由で未充足である（F008）。
- 先行タスク T-DOC-GRADE-1216-KKE1 の commit（`cli` の `e4a0339`）は、対象文書 1 ファイルだけの変更である。executor は、パス長、doc id 参照、trace 表の 8 列、`ff` の扱い、拡張の置き場、`branch-only` と wikilink の参照化が、実装・正本と合うことを確かめた。
- npm 同梱 0.18.0 版との差分では、決まりの意味の変更は見つからなかった。`branch-only` の事前検査が統合先の状態に妨げられないという明文は消え、参照先にも同じ明文はない。ただし統合順序の手順 1 から読み取れるため、executor は完了を妨げないと判断した。
- 今回の review で成果物の変更はない。runner が実行した検査のうち、`lint:md:changed`、`lint:fm:changed`、`validate:schema` は成功し、それ以外は変更の種類により非適用だった。
- 確認できなかった範囲がある。KKE1 だけの差分本文は `git show` の表示が許可されず、npm 同梱 0.18.0 版との差分（KKE1 より前の別項目の変更を含む）で代えた。KKE1 の実行記録のうち、`validate:schema` より後の検証結果は読んでいない。この範囲は verdict を `complete` 系とする根拠には使っていない。

## 3. 未充足事項・改善指示

- 直し漏れ F001（DC-002）: 「公開しない旧文書の保管」に例外を加え、別リポジトリのプロダクト文書は対象リポジトリで `git mv` してカタログの `path` を更新すると書く。または、移し方を `specdojo:id-and-file-naming-standard` の「`trash` ディレクトリへの移動」への参照だけにする。
- 直し漏れ F002: 「文書サイトと配布物の分担」の `specdojo index build` を `specdojo build --only index` に直す。
- 直し漏れ F003（DC-004）と F010: 「現行実装の境界」末尾の checkpoint の引き継ぎは、記録してから再開するという注意だけを残し、仕組みは `specdojo:command-reference` の `job checkpoint seed` への参照にする。あわせて移行用の小見出しを設ける。
- 直し漏れ F004: 廃止済みの sch-assessment の記述を削り、`tml-index.yaml` の扱いを `specdojo:timeline-design-guide` への参照にする。
- 直し漏れ F011: 「ソースを先に処理することで」の「ソース」を「プロダクト」に直す。記録文言 `app change: not applicable` も定義済みの用語に揃える。executor の確認では、この文言は `cli` の `src`・`tests`・`docs/ja` のうち本書にしか現れない。今回残った直し漏れのうち、前回の評価で挙がっていたのは `app change` の用語だけである。
- 判断が要る F005（major）: 「result によるトレーサビリティ」「複数リポジトリの worktree と統合順序」「複数リポジトリの統合の失敗と再開」を、(A) 複数リポジトリ運用の新しいガイドへ分けるか、(B) 本書に残して冒頭の扱う範囲に明記するかを決める。A の場合は `branch-workflow-guide`、`exec-worktree-guide`、`exec-operation-guide`、`specdojo-config-reference`、`release-v0-3-0-migration-guide` の章参照とカタログの更新が要る。
- 判断が要る F009（DC-001）: `Refs:` の値の形、project ID の付け方、40 文字の hash、記録の時点などの規範を、`specdojo:git-branching-standard` などの standard へ移すかを決める。`branch-workflow-guide` が本書の「result によるトレーサビリティ」を正本としているため、正本の指定もあわせて変える必要がある。F005 と一緒に決めるとよい。
- 判断が要る F006: `doc-index.json` の節を schema または拡張側の文書へ移すかを決める。`doc-index.schema.yaml` の `$comment` が本書を更新先としているため、あわせて変える必要がある。
- 判断が要る F007: `lib/` の置き場と、版ごとの移行ガイドを作らない方針を、SpecDojo 本体の開発者向け文書のどこへ移すかを決める。
- F008 は DC-001・DC-002・DC-004 の未充足をまとめた指摘のため、F001・F003・F009 を直した後に再評価する。executor は、今回の finding に誤検出はないと判断した。
- 対象外の文書の古い記述: `cli:docs/specdojo/schemas/v1/doc-index.schema.yaml` の `$comment` が、存在しない `packages/vscode-specdojo` を拡張の置き場としている。`specdojo/specdojo-vscode` に直すとよい。
- 対象外の文書の不足: `cli:docs/ja/specdojo/guides/exec-operation-guide.md` の統合状態の一覧に、実装が記録する `branch-only` がない。

## 4. approach に応じた確認

fully-guided の確認として、前回の finding 19 件のうち F008（文書の分割が必要なもの）以外の磨き込みが行われたことを確認した。前回の F008 は理由を付けて申し送られている。rulebook・recipe・sample は `_MISSING_` で、既存成果物を基準にしたことが KKE1 の result に残っている。

## 5. decision

- verdict: incomplete
