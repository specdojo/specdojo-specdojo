---
specdojo:
  id: prj-0001:pjr-vyyf-register-event-schema-modeline
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-09T12:04:11Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-10T11:18:00Z"
  conclusion: event のファイルの schema のパスを置き場から求める形にし、specdojo-specdojo・prj-0002 で実在の schema を指すことを確かめた
  derived_from:
    - PJR-4FZY
---

# PJR-VYYF 登録簿の event のファイルの schema のパスを置き場に合わせる

## 1. 概要

SPL-05。event のファイルの 1 行目の yaml-language-server の schema のパスが固定の 6 段上を指し、specdojo-specdojo では切れている

## 2. 入力

- 直し方の案は 4FZY の対応結果（`REGISTER_EVENTS_SCHEMA_MODELINE` を event のパスからの相対で求める。呼び出しは 4 か所。同期ブランチの既存の event の扱いも決める）
- PJR-4FZY の完了条件 2（量が多い指摘は別の todo に分けてよい）に従い、4FZY の executor が分ける候補とした。詳しい案は 4FZY の対応結果にある

## 3. 完了条件

- `cli:src/register/events.ts` の `REGISTER_EVENTS_SCHEMA_MODELINE` の固定の 6 段上のパスをやめ、event のファイルの置き場から schema への相対パスを求めて、1 行目の `yaml-language-server` に書く形になっている。
- schema の置き場は、ソースのリポジトリ（`docs/specdojo/` を持つ specdojo-cli）では `docs/specdojo/schemas/v1/register-events.schema.yaml`、導入したリポジトリ（specdojo-specdojo など）では `node_modules/specdojo/docs/specdojo/schemas/v1/register-events.schema.yaml` を指す。`npm link` で `node_modules/specdojo` が symlink のときも、実体のパスへ解決せず、リポジトリのルートからの決まった形で作る。
- event を書く 4 か所の入口（`register/core.ts`・`register/renumber.ts`・`register/create-commands.ts`・`register/event-merge.ts`）がすべて同じ求め方を使う。同期ブランチの専用 worktree で書くときも、そのリポジトリのルートから求める。
- ソースのリポジトリと導入したリポジトリの両方の形で、求めたパスが実在の schema を指すことをユニットテストで確かめている。
- 既存の event のファイルは、次に追記したときに 1 行目が書き直されることを確かめる。まとめての書き直しはこの項目では行わない。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`（cli）が通る。

## 4. 作業内容

| No  | 作業                                                                      | 担当                  | 状態 | メモ                           |
| --- | ------------------------------------------------------------------------- | --------------------- | ---- | ------------------------------ |
| 1   | schema への相対パスを event の置き場から求める関数を作り、4 か所で使う    | executor              | done | `registerEventsSchemaModeline` |
| 2   | ソースのリポジトリと導入したリポジトリの形のユニットテストを足す          | executor              | done | events-schema-modeline.test.ts |
| 3   | feature ブランチを cli の develop へ取り込み、手元で 1 件記帳して確かめる | specdojo-orchestrator | done | specdojo-specdojo で確かめる   |

## 5. 対応結果

- `cli:src/register/events.ts` に `registerEventsSchemaModeline(eventPath)` を追加し、固定の `REGISTER_EVENTS_SCHEMA_MODELINE` を廃止した。event のファイルから上位の `.git` を持つルートを求め、ルートに `docs/specdojo/schemas/v1/register-events.schema.yaml` があればそれを、なければ `node_modules/specdojo/docs/specdojo/schemas/v1/register-events.schema.yaml` を相対パスで指す（symlink は解決しない）。
- `serializeRegisterEvents`・`appendRegisterEvent`・`unionRegisterEventLogs` に任意の `eventPath` を足し、`core.ts`・`renumber.ts`・`create-commands.ts`・`event-merge.ts`（呼び出しは `exec/worktree-ops-merge.ts`）が渡す。同期ブランチの worktree でも、その worktree のルートから求まる。
- `eventPath` を省くと modeline は付けない（ユニットテストの内部用途のみ）。ルートが見つからない場合も付けない。
- 既存 event は次の追記で 1 行目が書き直される（テストで確認）。まとめての書き直しはしていない。
- テスト: `cli:tests/src/register/events-schema-modeline.test.ts`（ソース形・導入形・symlink・追記時の書き直し）。
- 残課題: 作業 3（cli develop への取り込みと specdojo-specdojo での記帳確認）は orchestrator が行う。

- オーケストレーターの確かめ（2026-12-10）: cli の develop へ `8432216` で取り込み、F8KT・J0WP と合わせて dist を作り直した。型の検査とこの項目のテストが通った。直した dist の `registerEventsSchemaModeline` で、specdojo-specdojo と prj-0002 の event の置き場から求めたパスが実在の schema（`node_modules/specdojo/docs/specdojo/schemas/v1/register-events.schema.yaml`）を指すことを確かめた。同期ブランチの専用 worktree には `node_modules` が無いが、書く相対パスは同じで、本体の checkout では解決する。cli の develop は `9c81a3f..d1950e0` で送った。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
