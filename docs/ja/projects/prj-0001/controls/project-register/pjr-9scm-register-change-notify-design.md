---
specdojo:
  id: prj-0001:pjr-9scm-register-change-notify-design
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-14T13:39:42Z"
  completed_at: "2026-12-14T14:13:06Z"
  conclusion: "統括のガイドに「register の変化の通知」の章を設計した（cli feature/coordinator eba58f0）: orchestrator attach（PTY）と register changes、ref の commit を安く比べる検知とカーソル、件数だけの 1 行の通知（bracketed paste）、入力中・出力・画面の 3 条件の待ち受け、node-pty を optionalDependencies に置き無ければ launch へ切り替え、実装の 4 段の分け方"
  derived_from:
    - PJR-S7N9
---

# PJR-9SCM register の変化を PTY 経由でオーケストレーターの TUI へ伝える仕組みを設計する

## 1. 概要

PJR-S7N9 の決定（PTY のラッパー＋specdojo の監視）に沿い、コマンドの形・検知・通知の文面・待ち受けの見分け方・node-pty の扱い・実装の分け方を統括のガイドに設計する

## 2. 入力

- PJR-S7N9（2026-12-14、indie 承認）: PTY のラッパー＋specdojo の監視。注入は決まった短い通知だけ・待ち受けのときだけ・読み取りのきっかけに限り、区切りでの doctor の確認も残す
- PTY は node-pty を使う（2026-12-14、indie が案 A を承認。案 B は OS の script コマンドなどで依存を足さない案）
- cli の作業は長く使うブランチ feature/coordinator で進める（統括の作業と同じ）

## 3. 完了条件

- cli の `feature/coordinator` の `docs/ja/specdojo/guides/coordinator-orchestrator-guide.md` に、register の変化の通知の章が足されている（PJR-S7N9 の決定に従う）。章には次がある。
  - 構成: 検知（`specdojo` が Git の ref を読む監視）と伝え方（PTY のラッパー）を分けた図または表。統括と各 project のオーケストレーターの両方で使うこと。
  - コマンドの形: TUI を PTY で包んで起動するコマンド（例: `specdojo orchestrator attach -- <TUI のコマンド>`）と、監視のコマンドまたは内部の部品の名前・引数・終了の仕方。既存のコマンドの名前と食い違わない。
  - 検知: 何を変化とみなすか（新しい項目・状態の遷移・受信箱の項目・統括の対象の project）、どこまで読んだかのカーソルの置き場、間隔の既定値、複数の変化をまとめる時間。
  - 通知の文面: 決まった短い文面（件数と、確かめるコマンド）だけで、個票の本文を流さないこと。
  - 待ち受けの見分け方: TUI が入力を待っているときだけ注入し、利用者の入力中・承認の確認の途中には割り込まない方法。claude・codex・opencode の見分け方の違いと、最初に対応するもの（claude）。
  - PTY: `node-pty` を使う（2026-12-14、indie が案 A を承認）。端末の大きさ・シグナル・終了コードの受け渡しと、`node-pty` が入らない環境での振る舞い（通知なしで TUI をそのまま起動し、区切りでの `doctor` の確認に頼る）。
  - 安全: 通知は読み取りのきっかけに限り、PJR-M9H2 の一括承認の模型と許可する操作を変えないこと。
  - 実装の分け方: 監視の実装、PTY のラッパーの実装（claude から）、codex・opencode の対応、通しの確認の順の todo の案と、それぞれの完了条件の案。
- src・テスト・`package.json` は変えない（設計だけ）。`package.json` への `node-pty` の追加は、実装の todo で利用者の承認のもとオーケストレーターが行うと書く。
- 親の検証（`npm run lint:md` を含む）が通る。

## 4. 作業内容

| No  | 作業                                                                                                                                                            | 担当 | 状態 | メモ                                                                         |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------- |
| 1   | 既存のコマンド（`watch`・`orchestrator launch`・`orchestrator watch-*`・`doctor` の受信箱の確認・`existingRegisterRefs`）を確かめ、名前と振る舞いの前提を決める | DEV  | done | `watch` の名前は使わず、`orchestrator attach` と `register changes` にした   |
| 2   | cli の統括のガイドに「register の変化の通知」の章を足す（構成・コマンドの形・検知・通知の文面・待ち受けの見分け方・PTY・安全・実装の分け方）                    | DEV  | done | 「決まっていること」に PJR-S7N9 の行を足し、子の todo の章を 10 に繰り下げた |
| 3   | prettier と markdownlint をガイドにかける                                                                                                                       | DEV  | done | 0 件。`npm run lint:md` を含む親の検証は runner が行う                       |

## 5. 対応結果

- 実施内容: cli の `feature/coordinator` の `docs/ja/specdojo/guides/coordinator-orchestrator-guide.md` に「register の変化の通知」の章を足した。PTY のラッパーは `orchestrator attach`（起動の組み立てを `orchestrator launch` と共通にする）、監視は `register changes`（読み取りのコマンドと `attach` の中の部品を兼ねる）とした。カーソルは Git の共通ディレクトリの下に置き、間隔は 30 秒、まとめる時間は 60 秒を既定値とした。通知の文面は件数・設定のラベル・確かめるコマンドだけとし、待ち受けは入力中でない・出力が静か・画面の型の 3 つで見分ける（claude が最初）。`node-pty` は `optionalDependencies` に置き、無い環境では `launch` と同じ起動に切り替えて `doctor` の確認に頼る。実装は 4 つの todo の案（監視 → claude のラッパー → codex・opencode → 通しの確認）に分け、それぞれの完了条件の案を書いた。
- 成果物: `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`。src・テスト・`package.json` は変えていない。
- 残課題: _ASSUMPTION_ 画面の見分けは制御文字を除いた出力の末尾で行う。足りなければ `@xterm/headless` などの依存の追加を利用者に諮る（ガイドに記載）。claude・codex・opencode の画面の型は実機で決める必要があり、実装の todo の完了条件に入れた。`package.json` への `node-pty` の追加は、実装の todo で利用者の承認のもとオーケストレーターが行う。実装の 4 つの todo の起票はオーケストレーターが行う。

## 6. 関連ドキュメント

- [[prj-0001:pjr-s7n9-register-change-notify|PJR-S7N9 register の変化をオーケストレーターの TUI へ伝える方式]]: 根拠の決定
- [[specdojo:coordinator-orchestrator-guide|統括オーケストレーター設計ガイド]]: 設計を書き足した先（cli の `feature/coordinator`）
