---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-vknb-20261217t034222z-d590e36c
  type: exec-result
  task_id: T-DOC-GRADE-1216-VKNB
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-VKNB/20261217T034222Z-d590e36c/plan.md
  started_at: "2026-12-17T03:42:34.552Z"
  completed_at: "2026-12-17T03:51:14.131Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md
---

# Edit Result

## 1. 実施内容

- plan/resultライフサイクルガイドに採点の指摘を反映した。major の3件（F009・F010・F020）はすべて解消し、minor の17件は F006・F007 を除く15件を直したと executor が報告している。
- 直す際は、実装（`src/exec/results.ts`、`src/shared/plan-templates.ts`、`src/shared/run-records.ts`、`src/exec/shorten-run-dirs.ts`、`src/migrations/migrate-records.ts` など）と、CLIコマンドリファレンス、exec運用ガイド、記録のイベントの版と移行ガイドに照らした。
- F006（「既存記録の移行」の分割）と F007（npm tarball からの導入確認の移設）は、文書の分割・追加やほかの文書の編集を伴うため、判断が要る指摘として申し送る。
- executor による対象ファイルの prettier と markdownlint は成功した。runner の検査で適用されたもの（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema`）は成功し、ほかは変更内容により非適用となった。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 採点の指摘を反映した。major では、plan と result の文書 ID の接頭辞、review の approach 別テンプレートなど実装との食い違いと、`_TODO_` / `_ASSUMPTION_` に関する指摘を解消した。minor では、出力例や記述の正確さ、重複の参照化、段落の整理、旧配置の説明の位置、導入の案内、文体と用語の指摘などに対応した。`catalog rewrite-repo-paths` の手順、`reopen` の説明、`exec move-events` の説明の重複は参照に置き換えた。見出しの名前・ID・status は変えていない。

## 3. 申し送り

- 判断が要る指摘 F006（vp-arc-single-responsibility）: 「既存記録の移行」は版を上げる時だけ使う運用者向けの手順で、日常の plan と result の説明とは読者と利用時点が異なる。選択肢は (a) 独立した移行ガイドへ分割し、記録のイベントの版と移行ガイド・exec運用ガイド・移行のお知らせからの参照を付け替える、(b) 今の文書に残し、導入の案内だけで到達できるようにする。このタスクは文書の分割と追加を行わないため、導入の「この文書で分かること」に移行と配置の検査を挙げるところまでにした。
- 判断が要る指摘 F007（vp-arc-single-responsibility）: 「npm tarball からの導入確認（オーケストレーター）」は移行の道具を変えた SpecDojo 開発者だけが行う検証である。選択肢は (a) 開発者向けの文書へ移す（移設先の決定とほかの文書の編集が要る）、(b) F006 の分割と合わせて移行ガイドへ移す、(c) 今の場所に残す。ほかの文書の本文を変えられないため、今の場所に残した。
- 対象外の文書の食い違い: CLIコマンドリファレンスの exec の表は、`exec shorten-run-dirs` も専用ブランチの worktree で移して stage すると書いている。実装（src/exec/shorten-run-dirs.ts）は実行した作業ツリーで rename するだけで、stage せず、専用ブランチの範囲の参照を書き換えずに残す。次のアクションは CLIコマンドリファレンス側の記述の修正。
- `exec shorten-run-dirs --dry-run` の出力例は、160 文字の上限での実測値がないため、件数と文字数をプレースホルダにした。
- project worktree の tmp/edit-guide.py は使わなかった作業用スクリプトで、削除コマンドに承認が必要なため残っている。git status には出ず、commit の対象外。不要なら削除する。

## 4. 進め方と型の適用

この plan は fully-guided で、rulebook・recipe・sample はいずれも `_MISSING_` のため、型は適用せず、既存の文書を基準に指摘の箇所を直した。指摘は実装と参照先の文書に照らして確かめた。重複していた説明は、参照先に同じ説明があることを確かめてから参照に置き換えた。rebase が止まっているときの停止は参照先に記述がないため、本文に残した。`exec shorten-run-dirs --dry-run` の出力例は、160文字の上限での実測値がないため、件数と文字数をプレースホルダにした。未解消の F006・F007 は、文書の分割・追加やほかの文書の本文の変更をこのタスクでは行わないためである。F006 については、導入の「この文書で分かること」に移行と配置の検査を挙げるところまでにした。次のアクションは、申し送りの選択肢から扱いを判断することである。
