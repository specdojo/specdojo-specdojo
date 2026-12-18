---
specdojo:
  id: prj-0001:pjr-8a9p-contract-stability-table
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-17T21:26:02Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-18T00:01:59Z"
  conclusion: コマンドリファレンスの安定度の区分に、約束ごとの一覧（区分・確かめる手段・移行の道・正本）を足し、cli の develop へ取り込んだ（f8c7800）。
  derived_from:
    - PJR-XFVY
---

# PJR-8A9P 利用者が頼る約束ごとの区分を、リファレンスに示す

## 1. 概要

stable と experimental の一覧・意味・移行の道を 1 か所で分かるようにする

## 2. 入力

- 利用者の決定（indie、2026-12-18）: 形の検査と移行の道がそろったものだけを stable とする

## 3. 完了条件

PJR-XFVY の決定 1 に従う。材料は PJR-9KF7 の対応結果 5.1 とする。

- 利用者が頼る約束ごとの一覧が、`cli:docs/ja/specdojo/references/` の既存のリファレンスの 1 か所にあり、約束ごとごとに区分（stable / experimental）・形を確かめる手段・移行の道・正本の場所が分かる。新しい文書は作らない。置き場を選んだ理由を対応結果に書く。
- stable の意味（互換を壊す変更には必ず移行の道を付ける）と、experimental の意味が書かれている。
- stable にするのは、今の実装で、形を確かめる手段と移行の道の両方が実在するものだけとする。PJR-9KF7 の後に足した仕組み（event の移行の道、`doc-index.json` の schema、移行のお知らせ）を実物で確かめ、9KF7 の案から区分を変えたものは理由を対応結果に書く。
- コマンドの区分の正本は今の `src/shared/command-stability.ts` のままとする。表の基準に合わないコマンドがあれば、区分を変えずに、案と理由を対応結果に書く。
- 既存の文書に同じ内容の説明があれば、参照に置き換える。
- `CHANGELOG.md`・依存・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。
- 型検査・テスト・lint は親の検証で確かめる。executor は、流していないコマンドを検証の欄に書かない。採点と実際の実行での確かめはオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                                                                                        | 担当               | 状態 | メモ                                                      |
| --- | ----------------------------------------------------------------------------------------------------------- | ------------------ | ---- | --------------------------------------------------------- |
| 1   | PJR-9KF7 の後に足した仕組み（event の移行の道、`doc-index.json` の schema、移行のお知らせ）を実物で確かめる | DEV                | done | 対応結果「区分を変えたもの」                              |
| 2   | `cli:docs/ja/specdojo/references/command-reference.md` の「安定度の区分」に約束ごとの一覧と意味を書く       | DEV                | done | 対応結果「置き場と書いたこと」                            |
| 3   | コマンドの区分を表の基準に照らし、合わないものの案を書く（区分は変えない）                                  | DEV                | done | 対応結果「コマンドの区分の案」                            |
| 4   | CHANGELOG に書く事項の区分と文案を書く                                                                      | DEV                | done | 対応結果「CHANGELOG に書く事項」                          |
| 5   | 型検査・テスト・lint、採点と実際の実行での確かめ                                                            | オーケストレーター | open | executor では流さない。親の検証とオーケストレーターが行う |

## 5. 対応結果

### 5.1. 置き場と書いたこと

置き場は `cli:docs/ja/specdojo/references/command-reference.md` の「安定度の区分（stable / experimental）」とした。新しい文書は作っていない。

- 選んだ理由: stable と experimental の意味と、`--help` の `[stable]`・`[experimental]` の印の説明が既にこの節にあり、コマンドの区分の表はテスト（`cli:tests/src/shared/command-stability.test.ts`）でこの節に固定されている。`--help` の印から利用者が引く先もこの文書である。設定・記録・型の約束ごとを別のリファレンスに置くと、意味の説明が 2 か所に分かれる。
- 節の構成: 冒頭に stable（互換を壊す変更には必ず移行の道を付ける。形を確かめる手段と移行の道の両方が今の実装にあるものだけ）と experimental の意味、移行の道の共通の入口（お知らせ、`migrate-records.js`）を置いた。「約束ごとの一覧」で約束ごとごとに区分・形を確かめる手段・移行の道・正本の場所を示し、既存のコマンドの表は「コマンドの区分」に移した（テストが読む範囲と行の形は変えていない）。
- 重複の整理: 各約束ごとの詳細（event の版の規則、`doc-index.json` の形、schema の版の規則）は書き写さず、正本の列で [[specdojo:record-event-versioning-guide]]・[[specdojo:docs-structure-guide]]・[[specdojo:schema-versioning-standard]] などへの参照にした。同じ区分の説明を持つ既存の文書は見つからなかった（`cli:README.md` の `grade` が experimental という一文と、オーケストレーターの運用ガイドの `orchestrator attach`（experimental）は、区分の値を示すだけで意味を説明していないため残した）。

### 5.2. 区分を変えたもの（PJR-9KF7 の案から）

PJR-9KF7 の後に足した仕組みを実物で確かめた。

| 約束ごと                                                                   | 9KF7 の案                        | この表       | 確かめたもの・理由                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| -------------------------------------------------------------------------- | -------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| exec のイベントと登録簿の event（`v: 1`）                                  | experimental                     | stable       | 形の検査は `exec-event.schema.yaml`・`register-events.schema.yaml` と `exec validate --records-only`。移行の道は [[specdojo:record-event-versioning-guide]] の版を上げる規則（読み替えを `versions.below` まで残す、`migrate-records.js` の段、版ごとのお知らせ）と、実在する `events` 段（`exec move-events`）・お知らせ `records-migration-0-15`。9KF7 が experimental とした理由の互換の分岐は、同ガイドの「v1 で読み替えている昔の形」に列挙され、テストで固定されている |
| `.specdojo/doc-index.json`                                                 | experimental                     | stable       | 9KF7 の時点で無かった `doc-index.schema.yaml` があり、`cli:src/docs/doc-index-schema.ts` で `build --only index` が書く前に検査し、通らない形は書かない。移行の道は schema の `version` を上げ、生成物を `build --only index` で作り直すこと（利用者が手で書くファイルではない）                                                                                                                                                                                             |
| 設定の `coordinator`・`coordinated_by`・`references`・`agent_members_path` | 基本キー（stable）に含まれる扱い | experimental | 使うコマンド（`coordinator`・`orchestrator`・`agent`）が experimental で、`agent_members_path` は experimental の `agent-members.yaml` の置き場のため。`coordinator`・`coordinated_by` は 9KF7 の後に足したキー                                                                                                                                                                                                                                                              |

区分を変えなかったが確かめたもの:

- 移行のお知らせは `cli:templates/notices/` に `records-migration-0-15`・`register-sync-removal-0-19`・`legacy-agent-settings-0-19` の 3 件があり、`notice list`・`notice apply`・`update`・`doctor` から示される。stable の行の移行の道はこの仕組みに拠る。
- `.specdojo/exec-defaults.yaml`・`agent-members.yaml` は、schema とお知らせ `legacy-agent-settings-0-19` の両方があるが、agent の選び方・失敗処理の形が動いているため experimental のままとした（両方そろうことは stable の必要条件で、十分条件ではない）。
- 文書の frontmatter の主なキーと schema の置き場 `v1` は stable のままとした。移行の道は [[specdojo:schema-versioning-standard]] の `v2` の規則とお知らせである。ただし同標準の `_UNDECIDED_`（Markdown の文書ごとの版の宣言、CLI が直書きで読む schema の読み分け、`doctor` による `v1` の参照の検出）は今の実装に無い。`v2` を出すまでに決める事項として同標準に残っている。
- 個票の本文の節の見出しと、実行記録の中身（evidence・`pipeline-state.json` のキー）は、移行の道が無いため experimental のままとした。

### 5.3. コマンドの区分の案

正本 `cli:src/shared/command-stability.ts` の区分は変えていない。stable のコマンド（`init`・`update`・`build`・`register`・`kata`・`exec run`・`catalog validate`）は、`--help` の印とテストで形を確かめ、お知らせと `update` を移行の道にでき、表の基準に合う。基準に照らして次の案がある。

- `notice`（`notice list`・`notice apply`）を stable にする案。stable の約束ごとの移行の道がこのコマンドに拠るため、名前やオプションが移行の道なしに変わると、stable の約束が守れなくなる。形は `notice.schema.yaml` で確かめられる。
- `exec validate` を stable にする案。stable とした event と実行記録の置き場を確かめる手段が `exec validate --records-only` で、利用者の CI（`run-record-layout`）と pre-push の検査が呼ぶ。今は親の `exec` の区分（experimental）を引き継いでいる。
- 正本のコメント「初期値は PJR-9KF7 の案。確定は PJR-XFVY で行う。」は XFVY の決定後も残っている。上の案の扱いを決めるときに書き直す。

### 5.4. CHANGELOG に書く事項

- 区分: `追加`（文書の一覧を足し、event と `doc-index.json` を stable と約束するため）。
- 文案: 「CLI コマンドリファレンスの『安定度の区分』に、利用者のリポジトリが頼る約束ごと（設定・frontmatter・登録簿・記録のイベント・実行記録の置き場・CLI・`doc-index.json`・型・schema の置き場）の一覧を加えた。約束ごとごとに stable / experimental の区分、形を確かめる手段、移行の道、正本の場所を示す。stable は、互換を壊す変更に必ず移行の道を付けるという意味である。exec のイベント・登録簿の event と `.specdojo/doc-index.json` は stable とした。」

### 5.5. 残課題

- 型検査・テスト・lint は親の検証、採点と実際の実行での確かめはオーケストレーターが行う（作業内容の No 5）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-xfvy-stable-contracts-before-v020]]（決定 1 の根拠）
- [[prj-0001:pjr-9kf7-contracts-inventory]]（材料の対応結果 5.1）
- [[specdojo:command-reference]]（一覧の置き場）
- [[specdojo:record-event-versioning-guide]]
- [[specdojo:schema-versioning-standard]]
- [[specdojo:docs-structure-guide]]
