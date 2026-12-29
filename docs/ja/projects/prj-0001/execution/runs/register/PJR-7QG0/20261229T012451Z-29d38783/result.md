---
specdojo:
  id: prj-0001:xer-pjr-7qg0-20261229t012451z-29d38783
  type: exec-result
  task_id: PJR-7QG0
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-7QG0/20261229T012451Z-29d38783/plan.md
  started_at: "2026-12-29T01:26:02.640Z"
  completed_at: "2026-12-29T01:36:48.443Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- cli:docs/ja/product/040-system-design/sysd-execution-security.md を新しく書いた（設計方針と採った理由、責務の分担、確かめの順序、守り G-01〜G-14 ごとの採った理由・止めない変化・残る範囲、要件 18 件の脅威・守り・コード・テストの対応表、仕様と要件との照合と案、残る弱点の種類と対策、検証観点）。
- cli:docs/ja/product/040-system-design/sysd-index.md の「関連ドキュメント導線」に新しい設計へのリンクを足した（`status` は変えていない）。
- 個票 pjr-7qg0-security-guard-design.md の作業内容を done にし、対応結果（守りかテストの対応が無い要件の一覧、未決事項と食い違い 6 件の照合と案、残課題）と関連ドキュメントを記入した。
- 実装と、要件・仕様の文書は変えていない。テストは流しておらず、対応表はテストのファイルとケース名を読んで取った。

## 2. 変更ファイル

- `cli:docs/ja/product/040-system-design/sysd-index.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-execution-security.md`: 追加

## 3. 申し送り

- 守りかテストの対応が無い要件（未対応）: `nfr-sec-004`（守り・テストとも無し。既知の例外 `nfr-sec-ex-001`）、`nfr-sec-005`（`G-13` が未実装。既知の例外 `nfr-sec-ex-002`、実装は PJR-WNF1）、`nfr-sec-007`（守りは固定の定義。解除の指定を与えて守りが変わらないことを確かめるテストを見つけていない）、`nfr-sec-008`（配布する設定の要件で本設計の守りの外。配布する設定の指定を数えるテストを見つけていない。適合は未確認のまま）、`nfr-sec-015`（既存の event が変わらないことを確かめるテストを見つけていない）。
- 守りの一部だけが欠ける要件: `nfr-sec-010` と `nfr-sec-013`（in-place の実行で runner が commit する経路、登録簿の `--register-commit` に、commit の範囲と `ready` への昇格の確かめが無い）、`nfr-sec-017`（`G-07`・`G-12`・`G-14` と job の親のプロセスで止めたとき、申し送りの記録か機構名が欠ける）。
- PJR-C8SB の「実装と食い違う点」6 件は今の作業ツリー（cli 0.22.4）でも同じだった。案（決定ではない）: 食い違い 1 と `Q-01` は実装で直す（PJR-WNF1）。食い違い 2 は実装で直す（`G-11` の行を標準エラーにも出し、機構名をそろえる）。食い違い 3・4 は実装で直す（`G-12`・`G-07` で止めたときに申し送りへ残し、機構名を付ける）。食い違い 5 は要件の範囲を決め直す（job の親は result を持たないため、記録先を job run の記録と標準エラーと読み、job run の記録へ理由を残す実装を足す）。食い違い 6 は要件の範囲を決め直す（`G-14` は run が始まる前に止まるため、仕様の記録先を標準エラーだけに直す）。
- 照合で新しく分かった点: `G-11` の申し送りの機構名は実装では `agent-commit-scope` で、仕様（sf-execution-guard）の `commit-scope` と違う。標準エラー・申し送り・仕様で 1 つにそろえる判断が要る。見張り（`watch-scan-classify`）が `commit-scope:` の行を読むため、行の先頭は変えない案とした。
- `Q-02` の案: in-place の実行は worktree の commit を通らない。保護対象と agent 自身の commit は各試行の `G-06` と `G-08` が止める。runner が commit する経路（登録簿の `--register-commit`）に `G-11`・`G-12` に当たる確かめを足す（実装）。runner が commit しない in-place は、人が commit の前に差分を確かめる前提として仕様の適用範囲に書く。
- `Q-04` の案: `nfr-sec-010`・`nfr-sec-013`・`nfr-sec-017` は、直すまで nfr-security-safety の「例外運用」へ足す。`nfr-sec-007`・`nfr-sec-015` はテストを足してから判定し、`nfr-sec-008` は未確認のまま据え置く。
- 未決: 上の案を採るかを PO と ARC が件ごとに決め、実装の項目を登録簿へ起票する。本タスクでは起票していない。決定の後に、仕様・要件・設計（sysd-execution-security の「仕様・要件との照合と案」「未決事項」）を直す。
- 範囲の外のため直していない点: nfr-security-safety と sf-execution-guard は設計を `sysd-execution-security`（未作成）と書いている（リンクへ替える変更が要る）。sysd-index の「関連ドキュメント導線」と「未決事項と後続作業への影響」は `nfr-index` を未作成と書いている（実在する）。sysd-agent-settings の「検証観点・関連文書」から新しい設計への導線は足していない。
- 対応表のテストは、ファイルとケース名を読んで対応を取ったもので、executor はテストを流していない。合否は親の検証と受入条件で確かめる。sysd-index の差分が 12 行あるのは、リンクを足した行に合わせて Prettier が表の列幅をそろえ直したためで、内容の変更は 1 行だけである。
- 適用外の検証: `npm run validate:history-links`（個票（履歴蓄積ファイル）を変更したが、プロジェクトのリポジトリの package.json に `validate:history-links` script が無い。個票には Markdown リンクを書かず wikilink とインラインコードだけを使った）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-7QG0` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                     | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-7QG0` | `cli`      | `feature/next-0230` | `feature/security-guard-design` | merged    | not applicable | `d85ad3cbd00517a40bba42f61cdae801f1bbda7f` | 2026-12-29T01:37:19.166Z |
| `prj-0001:PJR-7QG0` | `vscode`   | `develop`           | `feature/security-guard-design` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T01:37:19.166Z |

<!-- markdownlint-enable MD013 -->
