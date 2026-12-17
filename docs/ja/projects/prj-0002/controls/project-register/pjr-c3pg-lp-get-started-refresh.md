---
specdojo:
  id: prj-0002:pjr-c3pg-lp-get-started-refresh
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-17T11:26:13Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-17T11:56:38Z"
  conclusion: LP の始め方を SpecDojo 0.18.0 に合わせ、specdojo-lp の develop へ統合した。main への反映は利用者へ引き渡した
  derived_from:
    - prj-0001:PJR-W2F6
---

# PJR-C3PG specdojo.org の始め方を今の SpecDojo に合わせる

## 1. 概要

Node.js の版、Antigravity の起動の script、最初のブランチを直し、公開に向けて引き渡す

## 2. 入力

- 利用者の承認（indie、2026-12-17、prj-0001 のセッション）: 直す。SpecDojo 0.19.0 を待たずに公開する。main への反映は利用者へ引き渡す
- 確認した食い違い（2026-12-17）: Node.js が 22.13 以上（正しくは 22.17 以上）、Antigravity が orch:flash（正しくは orch:agy）、git init にブランチの指定がない。対象は specdojo-lp の src/components/sections/GetStarted.astro
- 公開中のページは旧サイトと旧リポジトリへリンクしている。直し（PJR-QN3P）は specdojo-lp の develop にあり、main へは未反映（develop が 10 件先行、main だけの commit が 4 件）
- 完了条件の案（prj-0002 のオーケストレーターが確かめて完了条件の章へ書く）: 上の 3 点を直し、ほかの provider の script とコマンドも今の init と CLI に合わせる。git init -b develop とし Quick Start ガイドと食い違わない。旧サイトへのリンクが残らない。CHANGELOG の Unreleased に書く。デザインと文章の主旨、LP 自身の開発に要る Node.js の版は変えない

## 3. 完了条件

- specdojo-lp の `src/components/sections/GetStarted.astro` で、Node.js の要件が 22.17 以上、Antigravity の起動が `npm run orch:agy`、プロジェクトのリポジトリの作成が `git init -b develop` になっている。
- provider の表の script の名前が、SpecDojo 0.18.0 の `init` が作る名前（`orch:opus`・`orch:sonnet`・`orch:opencode`・`orch:sol`・`orch:luna`・`orch:agy`・`orch:agy-neon`・`orch:copilot`）と合い、copilot の行がある。
- 始め方に載せたコマンド・オプション・agent の名前（`claude-executor`・`claude-reporter` など）が、SpecDojo 0.18.0 にある。確かめる先は、導入済みの `node_modules/specdojo` の `dist`・`templates`・`docs` とする。ほかに食い違いがあれば直し、見つけたものと直し方を対応結果に書く。無ければ「なし」と書く。
- specdojo-lp の `src/` に、旧サイト（`specdojo.github.io/specdojo`）と旧リポジトリ（`github.com/specdojo/specdojo`。`specdojo-cli` などの名前が続くものは除く）へのリンクが残っていない。
- specdojo-lp の `CHANGELOG.md` の `## Unreleased` に、この変更を書いている。公開済みの版の節は変えない。
- 変えるのは、specdojo-lp の `src/components/sections/GetStarted.astro` と `CHANGELOG.md`、個票の対応結果だけとする。デザイン、文章の主旨、始め方のほかの節、LP 自身の開発に要る Node.js の版（`README.md`・`package.json`）は変えない。
- specdojo-lp の format-check・lint-md・lint-ts・typecheck・build が、親の検証として通る。
- `main` への反映と公開は対象外とする。統合の後に orchestrator が変更の範囲を示し、利用者へ引き渡す。

## 4. 作業内容

| No  | 作業                                                                                        | 担当                  | 状態 | メモ           |
| --- | ------------------------------------------------------------------------------------------- | --------------------- | ---- | -------------- |
| 1   | Node.js の版・Antigravity の script・`git init` のブランチを直し、copilot の行を足す        | DEV                   | done | -              |
| 2   | 始め方のコマンド・オプション・agent の名前を SpecDojo 0.18.0 と照らし合わせ、食い違いを直す | DEV                   | done | -              |
| 3   | `CHANGELOG.md` の `## Unreleased` に書く                                                    | DEV                   | done | -              |
| 4   | 統合の後に完了条件を確かめ、`main` へ反映する範囲を利用者へ示す                             | specdojo-orchestrator | done | 対応結果に記載 |

## 5. 対応結果

実施内容（`specdojo-lp:src/components/sections/GetStarted.astro`）:

- Node.js の要件を 22.17 以上、リポジトリの作成を `git init -b develop` にした。
- provider の表の Antigravity を `orch:agy`（`orch:agy-neon`）にし、copilot の行を足した。
- `specdojo-lp:CHANGELOG.md` の `## Unreleased` に変更を書いた。

SpecDojo 0.18.0（`node_modules/specdojo` の `dist`・`templates`・`docs`）との照合で、ほかに見つけた食い違いと直し方:

- `register build` はヘルプに出ない互換用の入口のため、`build --only register` にした。
- 実行記録の置き場が `execution/exec/` だったため、`execution/runs/register/` にした。

旧サイト・旧リポジトリへのリンクは、`src/` を検索して残っていないことを確かめた。

申し送り:

- LP の例は、プロダクト側の統合先を `main` としている。Quick Start ガイドの例は `develop` だが、プロジェクトのリポジトリの `git init` とは別の設定のため変えていない。
- `main` への反映と公開は対象外。作業内容の No 4 は統合の後に orchestrator が行う。

確かめ（specdojo-orchestrator、2026-12-17、specdojo-lp の `develop` の f37c789）:

- 762a01d からの差分は `src/components/sections/GetStarted.astro` と `CHANGELOG.md` の `## Unreleased` の 1 行だけである。`src/` に旧サイトと旧リポジトリへのリンクは無い。
- 統合の後に format-check・lint-md・lint-ts・typecheck・build を流し、すべて通った。
- 使い捨ての場所に SpecDojo 0.18.0 を入れ、始め方のコマンドを試した。導入・`init`（オプション指定）・`register add`・`build --only register` は動いた。`init` が作る script は provider の表と合い、`claude-executor`・`claude-reporter` も名簿にある。`exec run` は dry-run だけで確かめた。`register close` は、未実行の項目の作業内容に `_TODO_` が残るため止まった。実際の流れでは executor が埋めるため、手順の誤りではない。
- `main` への反映: `develop` は `main` より 12 件先行し、試しのマージで衝突は無かった。表示に効くのは PJR-C3PG・PJR-QN3P・PJR-RF1S の変更である。PR の作成・マージと公開は利用者へ引き渡した。公開の後に `CHANGELOG.md` の `## Unreleased` を公開日の節へ移す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-w2f6-lp-get-started-refresh|PJR-W2F6]]（起票の元）
- [[prj-0002:pjr-qn3p-lp-links-after-repo-split]]: 旧サイトと旧リポジトリへのリンクの直し。`main` へは未反映
