---
specdojo:
  id: prj-0001:xer-pjr-xdh9-20261223t125049z-6a3a64e6
  type: exec-result
  task_id: PJR-XDH9
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XDH9/20261223T125049Z-6a3a64e6/plan.md
  started_at: "2026-12-23T12:52:23.357Z"
  completed_at: "2026-12-23T13:11:56.661Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 採点の前に文書の一式を通読して突き合わせる approach `cross-deliverable-check` を足し、schedule の `cross_deliverable_passes` と登録簿の todo（targets 2 件以上）の両方から流せるようにした。schema・雛形・リファレンス・ガイド・単体テストも合わせた。きぬやの会計の 17 文書で plan を作り、executor が plan の手順で通読して食い違い 12 件（対象外に直す先 6 件、question 候補 6 件）を個票に記録した。事実の台帳は無かった。別の agent での exec run と PJR-9NRN の一式の確認は行えておらず、個票の作業 No.2 は open のまま申し送る。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/ryu-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/schedule-design-guide.md`: 変更
- `cli:docs/ja/specdojo/references/approach-reference.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/specdojo/schemas/v1/exec-common.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/register-item-frontmatter.schema.yaml`: 変更
- `cli:src/exec/core.ts`: 変更
- `cli:src/exec/plans-core.ts`: 変更
- `cli:src/exec/plans-generation.ts`: 変更
- `cli:src/exec/plans-storage.ts`: 変更
- `cli:src/exec/register.ts`: 変更
- `cli:src/exec/results.ts`: 変更
- `cli:src/exec/strategy.ts`: 変更
- `cli:src/register/approach.ts`: 変更
- `cli:src/schedule/strategy-generate-document.ts`: 変更
- `cli:src/schedule/strategy-generate.ts`: 変更
- `cli:src/schedule/strategy-profiles.ts`: 変更
- `cli:src/shared/agent-types.ts`: 変更
- `cli:tests/src/exec/plans.test.ts`: 変更
- `cli:tests/src/exec/results.test.ts`: 変更
- `cli:tests/src/register/catalogless-target.test.ts`: 変更
- `cli:tests/src/register/item.test.ts`: 変更
- `cli:tests/src/schedule/strategy-generate.test.ts`: 変更
- `cli:docs/ja/specdojo/exec-templates/xep-cross-deliverable-check-template.md`: 追加
- `cli:docs/ja/specdojo/exec-templates/xer-cross-deliverable-check-template.md`: 追加
- `cli:src/register/document-set-target.ts`: 追加

## 3. 申し送り

- 未確認: PJR-9NRN の一式にある既知の食い違い 3 件を拾えるかは確かめていない。cli のブランチ `feature/prj-0001/doc-trial-specdojo-itself` を読む git 操作が executor に許可されなかった。オーケストレーターが作業ツリーを用意し、`cli:&lt;パス&gt;` を targets に 2 件以上並べた todo を `cross-deliverable-check` で流し、`trial-comparison.md` の 3 件と比べる。既知の 3 件は agent に伝えない。
- 未実施: 別の agent による `exec run`。きぬやの一式の結果は、雛形を書いた executor 自身が plan の手順で通読したもので、独立した確認ではない。
- C-01: 条件 / prj-success-criteria-and-acceptance-criteria の判定手順 4 と bps-import-reconciliation の E-03 / 否決時は次の取り込みの前に打ち消して判定し直すとするが、1〜11 月分は次の月のファイルでしか打ち消せない / 問い: いつ判定し直すか / 根拠なし / question 候補
- C-02: 条件 / br-receivable-check の Z-01 と bps-monthly-journal-file / 営業日の無い月に直しのファイルを作ると、つけ残高を判定できず確認資料を渡せない / 問い: 何と比べるか / 根拠なし / question 候補
- C-03: 条件 / br-receivable-check の入力と br-monthly-import-content の I-02・K-10 / 最終営業日の締め後と末日の残高を比べるため、後の休業日の締めで差が出る / 問い: 時点をどちらにそろえるか / 根拠なし / question 候補
- C-04: 条件 / br-receivable-check・bps-advisor-report と mip-index / 差の直し方が訂正だけになっており、開始残高の入れ直しが無い / mip-index が正しい。前の 2 文書に足す / mip-index の移行後ハイパーケア方針 / 対象外に直す先
- C-05: 条件 / cdfd-bridge の 5.1 の説明と bps-monthly-journal-file の出力 / 対象なしを残す条件が違う / 照合結果の無い月だけ残すのが正しい。cdfd-bridge を直す / 対象外に直す先
- C-06: 業務の範囲 / cdfd-overview・cdfd-bridge の図と bps-monthly-journal-file / 年度外の訂正を後継の税理士へ伝える線が図に無い / 図に足す / 対象外に直す先
- C-07: 種類 / cdfd-bridge の P-04-02 の入力と bps-advisor-report の S-02 / 入力の一覧に年度外の訂正が無い / cdfd-bridge の 5.3 と 6.3 に足す / 対象外に直す先
- C-08: 業務の範囲 / prj-scope・mip-index・cdfd-bridge / 営業日の暦を入れて直す仕事がどのフェーズ・プロセスにも無い / 問い: どこに置くか / question 候補
- C-09: 業務の範囲 / prj-scope・dmd-opening-balance / 現金の預け入れと店主の家計への引き出しの記帳がどの文書にも無い / 問い: だれがどう記帳するか / question 候補
- C-10: 業務の範囲 / prj-scope の対象期間と bac の BAC-07・BAC-09 / 範囲外の期間である年度の境目を受入条件が扱う / 問い: 範囲に含めるか / question 候補
- C-11: 条件 / dmd-opening-balance の検証方法と mip-index の MC-02・AC-04 / 年末の残高を確かめる人が違う / 店主だけが正しい。dmd-opening-balance を直す / 対象外に直す先
- C-12: 用語 / AC-02・prj-overview・prj-scope・br-monthly-import-content と bps-import-reconciliation / 取り込み済みと照合済みが混ざる / 照合済みへそろえる / cdfd-overview の取り込み記録 / 対象外に直す先
- 起票の案（機械検査で足りないもの）: 1) カタログ外と別の名前空間の文書の `based_on` の参照先、2) 本文の wikilink の未解決を lint の誤りにする、3) 項目 ID の名称違い、4) ほかの文書の項目 ID への参照切れ、5) 種類・状態の名前の文書間の差。既存の検査で足りる範囲は個票の 5.4 に書いた。
- CHANGELOG に書く事項: 追加は approach `cross-deliverable-check`（schedule の `cross_deliverable_passes` と登録簿の todo から使える）。変更は `schedule strategy generate` が strategy に書いたこの段を作り直しても残すこと。
- 残課題: 登録簿の `cross-deliverable-dedup` は対象が 1 件に限られ、複数の文書を渡せない（今回は変えていない）。英語版の文書は直していない。C-01〜C-12 の起票と完成例の手直しの時期はオーケストレーターが決める。
- 適用外の検証: `npm run validate:history-links`（project の package.json にこの script が無い。個票には Markdown リンクを書いていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-XDH9` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-XDH9` | `cli`      | `feature/document-set-flow` | `exec/prj-0001-PJR-XDH9` | merged    | not applicable | `4f1fc0b10221ada44efc5b7705ab3e8104af65c4` | 2026-12-23T13:12:39.518Z |
| `prj-0001:PJR-XDH9` | `vscode`   | `develop`                   | `exec/prj-0001-PJR-XDH9` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T13:12:39.518Z |

<!-- markdownlint-enable MD013 -->
