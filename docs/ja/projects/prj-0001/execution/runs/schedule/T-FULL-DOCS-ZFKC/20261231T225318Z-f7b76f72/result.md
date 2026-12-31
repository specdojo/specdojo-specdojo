---
specdojo:
  id: prj-0001:xer-t-full-docs-zfkc-20261231t225318z-f7b76f72
  type: exec-result
  task_id: T-FULL-DOCS-ZFKC
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-ZFKC/20261231T225318Z-f7b76f72/plan.md
  started_at: "2026-12-31T22:53:31.990Z"
  completed_at: "2026-12-31T22:58:17.563Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md` の採点指摘 16 件を、実装と正本に照らして扱った。executor の報告では、major の F004 を含む 14 件を解消した。
- F001 は対応記録の参照を加えるところまでで、反映を追う項目の起票が残る。F007 は重複を削ったが、sample 比の上限 1.5 倍はまだ超えている見込みである。
- executor が実行した整形、写しの同期検査、空白の検査と、runner の適用対象の検査はすべて passed だった。ほかの runner の検査は、変更の種類により `not_applicable` である。

## 2. 変更ファイル

- `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md`: 重複を統合・削除した。子設計への委譲の文 3 か所を「起動方法」へ、共通の禁止事項を「設計方針」への参照へ、「保守」の Antigravity の段落を「起動方法」へ、SSOT とラッパーの説明を「設定ファイル構成」へまとめ、実行フローと重なる「対話駆動」の項目を削った。加筆したのは、`attach` の動作と参照先、失敗・拒否・承認なしの分岐、Codex で効く設定、worktree のブランチが一致しないときの停止と復旧、テストのコマンド、横断ルールの Rule ID、OpenCode の配布の定義である。指摘の外の誤りとして、本体の Codex・Antigravity に渡す指示本文のパスを、`package.json` の実物に合わせて `.specdojo/&lt;provider&gt;/orchestrator.md` に改めた。

## 3. 申し送り

- F001 の残り: OpenCode のオーケストレーターの定義に `npx specdojo` の規則を足して並べ替える案は、PJR-R92J の対応結果（同じ趣旨の記録は PJR-DKTV）にある。登録簿の一覧を検索した範囲では、反映を追う開いた項目は見つからなかった。次のアクション: 反映の todo を起票し、対象文書の「安全と権限」の参照をその ID に差し替える。対象は保護された設定の `cli:templates/opencode/agents/specdojo-orchestrator.md` と `.opencode/agents/` の各オーケストレーターの定義。
- F007 の残り: 空白・改行・ハイフンを除いた字数は 9,540 字から 9,176 字になった（grade の数え方とは異なる参考値）。sample 比の上限 1.5 倍はまだ超えている見込み。残りは起動・権限・固定 worktree・検証の判断に要る記述と見て削っていない。さらに縮めるなら、npm スクリプトの一覧表と固定 worktree の仕組みを別の正本へ移すかの判断が要る。
- 気づき（変更していない）: `cli:.opencode/agents/` の `qwen-orchestrator.md` と `gemma-orchestrator.md` には、配布の定義にある `push-range` の `allow` が無い。上の todo に含めるとよい。
- 気づき（変更していない）: 対象文書の project の解決順序には今のブランチの名前が入るが、SSOT の指示本文の「プロジェクトの解決順序」には入っていない。実装は確かめていないため、対象文書の既存の記述を残した。次のアクション: 実装を確かめ、違う側を直す。
- 判断が要る指摘: なし。誤りとして直さなかった指摘: なし。
- 型の気づき: なし

## 4. 進め方と型の適用

rulebook と sample を読み、sample は形式の参照だけに使った。あわせて `sysd-agent-settings`、プロジェクト概要、実装エビデンス 2 件を参照した。指摘の事実確認のため、plan に宣言の無い `cli` の実装・設定・テスト、関連する設計書とガイド、登録簿の個票も、読み取りだけで確かめた。重複する記述は 1 か所にまとめるか参照に置き換え、不足していた分岐・参照先・検証方法は加筆した。F007 で残る分量は、起動・権限・固定 worktree・検証の判断に要る記述と見て削っていない。
