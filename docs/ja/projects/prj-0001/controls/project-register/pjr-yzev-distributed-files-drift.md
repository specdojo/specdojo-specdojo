---
specdojo:
  id: prj-0001:pjr-yzev-distributed-files-drift
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-18T13:31:46Z"
  due_on: "2026-12-24"
---

# PJR-YZEV specdojo update を見直す（入れる前の移行の確かめ、配った写しの記録、更新の後の案内）

## 1. 概要

update が、移行のお知らせを入れる前に評価して止める、配った中身を記録して同じ版でも手を加えていない写しだけを更新する、更新の後にすべきことを示す。0.18.0 から 0.19.0 への上げ方を実際に確かめ、リリースノートの文案を作る。

## 2. 入力

- 版の計画（indie、2026-12-18）: 0.19.0 に含める。期限は 12/24。
- 2026-12-18、このリポジトリの .agents/skills の 5 つのうち 4 つが雛形より古く、オンボーディングの skill に 0.19.0 で外した `register_sync` が残っていた。config scaffold は --force で全部を上書きするしかなく、自分で直した所も消える。
- 2026-12-18、indie の指摘で update を見直すことにした。調べた事実: update は CHANGELOG の表示・更新・配ったファイルの確かめ（stale と modified の区別、1 ファイルずつの選択）・移行のお知らせの表示をすでに持つ。お知らせは新しい版を入れた後に示す（0.18.0 も同じ）。同じ版では写しの由来が unknown になる。0.18.0 から 0.19.0 へは 0.18.0 の update が動くため、入れる前の確かめは 0.19.0 から先にしか効かない。

## 3. 完了条件

- `specdojo update` が、上げる先の版の移行のお知らせを、新しい版を入れる前に評価する。お知らせに「古い版のうちに済ませる移行」の印（例: `before_update: true`。名前と書式は決めて記録する）があり、利用リポジトリに当てはまるときは、入れずに止め、手順と戻し方を示す。`register-sync-removal-0-19` と `legacy-agent-settings-0-19` に、この印を付けるかを判断して付ける。
- `config scaffold`・`init`・`update` がファイルを配るときに、配った中身の記録（パスとハッシュなど。置き場と書式は決めて記録する）を残す。同じ版のままでも、`update` と `doctor` が、手を加えていない写しと手を加えた写しを見分ける。`doctor` は古い写しがあることを 1 行で知らせ、`update` は版を上げずに写しだけを確かめて更新できる（オプションの名前は決めて記録する）。記録が無い既存のリポジトリでの扱い（今の `unknown` の扱いを保つなど）を決める。
- 更新の後に、すべきこと（当てはまる移行のお知らせがあれば `notice apply` で todo を起票すること、オーケストレーターを再起動すること、配ったファイルの確かめの結果）をまとめて示す。
- 0.18.0 → 0.19.0 の上げ方を、0.18.0 の `update`（`--dry-run` を含む）で、`register_sync` が残る試しのリポジトリに対して実際に確かめ、何が示され、どこで止まるかを個票の対応結果に書く。その結果に基づく安全な上げ方の文案（リリースノートと CHANGELOG の冒頭に置くもの）を対応結果に書く。
- 単体テスト・結合テストを足し、`docs/ja/specdojo/references/command-reference.md` の `update`・`doctor` の説明と、関係するガイドを直す。`CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。
- 型検査・テスト・lint は親の検証で通す。保護された設定は変えない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
