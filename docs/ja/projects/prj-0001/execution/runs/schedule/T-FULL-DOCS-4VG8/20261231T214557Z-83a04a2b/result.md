---
specdojo:
  id: prj-0001:xer-t-full-docs-4vg8-20261231t214557z-83a04a2b
  type: exec-result
  task_id: T-FULL-DOCS-4VG8
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-4VG8/20261231T214557Z-83a04a2b/plan.md
  started_at: "2026-12-31T21:46:10.573Z"
  completed_at: "2026-12-31T21:52:24.286Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/040-system-design/sysd-antigravity-agent-settings.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/040-system-design/sysd-antigravity-agent-settings.md` の採点指摘を直した。executor の報告では 26 件のうち 24 件に対応し、F009 と F014 は直していないか解消していない。
- F009 は指摘が誤りと判断し、直していない。直すべきは `tsd-home-mac-dev-server` の側である。
- F014（分量）は重複を削ったが解消していない。本文は 10,895 字から約 1 万 6 百字（概算）になり、sample の約 2 倍のままである。
- F026（major）は、`--settings` の配列の結合か置換かが未確認であることを残し、どちらでも必須の制限が欠けない設計と影響を制約として記述して `_ASSUMPTION_` の目印を外した。挙動の確認は「実機確認の申し送り」の 1 に置いた。
- F003 の一部（`priority` と自動選択の対象外を再評価する条件・時期）は判断が要る指摘として申し送り、本文には「再評価の時期は決まっていない」と記述した。
- prettier と markdownlint は通過した。親 runner が適用した検査もすべて通過した。参考で実行した `catalog validate` は、今回変更していない `based_on` の 3 件で終了コード 1 となった。

## 2. 変更ファイル

- `cli:docs/ja/product/040-system-design/sysd-antigravity-agent-settings.md`: 採用理由と出典、対象範囲と利用者、`priority` の向きと値と PJR-ME20 の結論、確認した agy の版、読込対象、検証のコマンドと合格条件、Rule ID と導線、実機確認の済みと未確認の区別を追加した。deny の説明をまとめ、npm script の説明を `sysd-orchestrator-agent-settings` への参照に替え、「既存利用者の移行」を独立した章にした。

## 3. 申し送り

- 型の気づきと、直さなかった指摘・判断が要る指摘・実機確認の残りは、executor の申し送りに記載のとおりである。
- F009（直さなかった指摘）: PJR-2T2S は agy の認証を `~/.gemini` ボリュームで永続化済みと記録し、`templates/antigravity/README.md` も agy の設定を `~/.gemini/antigravity-cli/` としている。対象文書の記述が正しい。`tsd-home-mac-dev-server` は Antigravity CLI の設定・認証を `~/.config/antigravity`、`~/.gemini` を Gemini CLI 用としており、そちらを直す。ほかの文書の本文は変えない指定のため未修正。
- 別文書の古い記述: `sysd-orchestrator-agent-settings` の「npm スクリプト」は、本体のプロジェクトリポジトリの Codex と Antigravity に渡す指示本文を SSOT（`.agents/specdojo-orchestrator.agent.md`）としている。現在の `package.json` の `orch:sol`・`orch:agy` は `--prompt-file .specdojo/codex/orchestrator.md`・`.specdojo/antigravity/orchestrator.md` を渡す。対象文書は同節を参照する形に替えたため、同節の修正が要る。
- F014（未解消）: 本文は約 1 万 6 百字（概算）で、sample の約 2 倍。上限の minor 1.5 倍を超えたまま。残りは判断に要る制約・例外・確認項目と判断した。さらに減らすなら「実機確認の申し送り」を個票へ移す案があるが、分冊の判断が要る。
- 判断が要る指摘（F003 の一部）: agy の `priority` と自動選択の対象外を再評価する条件・時期は、確認した PJR-ME20 に記録がない。本文には「再評価の時期は決まっていない」と書いた。同書の比較は 1 回で旧モデル（`gemini-3.1-pro-high`）によるため、再評価するかを PO / ARC が決める。
- 実機確認が残る（F026・F024）: 「実機確認の申し送り」の 1〜5 は、実施した記録を確認できなかった。とくに `--settings` の配列の結合／置換は未確認。認証と使用枠が要るため人が行う。記録先の個票の起票も要る。本文では「確認を行う個票とその result」とした。
- 参照の範囲: 指摘を正本に照らすため、plan の宣言外の PJR-2T2S・PJR-ME20・PJR-NE6A・PJR-917V・PJR-X0TD、運用プレイブック、`sysd-orchestrator-agent-settings`、`sysd-execution-security`、`sysd-cross-cutting-policy`、`sysd-critical-flows`、`tsd-home-mac-dev-server`、`opr-agent-cli-update`、配布原本の README と名簿、`src/exec/antigravity-session.ts`・`src/exec/run/shared.ts`、`.devcontainer`、exec のガイドとコマンドリファレンスを、全文または該当箇所だけ読み取り専用で参照した。外部の情報は参照していない。
- 削除・統合の記録: 対話型の npm script・モデル名・本体リポジトリとの差は `sysd-orchestrator-agent-settings` への参照に替えた。git の deny の列挙は `ANTIGRAVITY_WRITE_COMMAND_DENY`・`ANTIGRAVITY_GIT_WRITE_ACTIONS` への参照と例にまとめた。Git の検査の基準は `sysd-execution-security` への参照に替えた。1.5.24・1.5.25 の結果は版の表と「実機確認の申し送り」に移した。`settings.global.json` を配布しない旨は `--global` 非対応の記述と重なるため削った。
- 見出し: 名前は変えず、「既存利用者の移行」を 7 章へ上げ、「利用制限と検証」を 8 章にした。「権限と保護境界」に小節「権限の合成」「headless の edit の command」を加えた。
- 既存の `catalog validate` のエラー 3 件（本タスクの変更とは無関係）: `bes-routine-due` の `based_on` の `cdfd-routine`・`stsd-routine-run` と、`br-review-verdict` の `based_on` の `bps-task-completion` が、`depends_on` の推移閉包に含まれていない。
- 型の気づき: `specdojo:sysd-head-office-product-lookup-sample` は 1 つの照会機能の設計で、権限・移行・実機確認まで持つ provider 別の子設計とは範囲が違う。大きさの指標の基準にすると、判断に要る内容だけでも上限を超えやすい。直し方の案: `sysd-rulebook` の `sample` に provider 別の子設計の sample を足すか、大きさの基準にする sample を成果物ごとに選べるようにする。
- 適用外の検証: `npx specdojo catalog validate --project prj-0001`（成果物の変更は cli リポジトリの docs/ja/product/ だけで、docs/ja/projects/ に及ばない）

## 4. 進め方と型の適用

plan の fully-guided に沿い、既存記述を基礎に指摘箇所を直した。重複は正本への参照にまとめた。対話型の npm script・モデル名・本体リポジトリとの差は `sysd-orchestrator-agent-settings` へ、Git の検査の基準は `sysd-execution-security` へ、git の deny の列挙は `ANTIGRAVITY_WRITE_COMMAND_DENY` と `ANTIGRAVITY_GIT_WRITE_ACTIONS` への参照と例に替えた。1.5.24 と 1.5.25 の確認結果は版の表と「実機確認の申し送り」に移した。`settings.global.json` を配布しない旨は、`--global` 非対応の記述と重なるため削った。見出しの名前は変えず、「既存利用者の移行」を 7 章に上げ、「利用制限と検証」を 8 章にした。「権限と保護境界」には小節「権限の合成」「headless の edit の command」を加えた。指摘を正本に照らすため、plan の宣言外の文書・実装も該当箇所または全文を読み取り専用で参照した（対象は申し送りに記載）。外部の情報は参照していない。
