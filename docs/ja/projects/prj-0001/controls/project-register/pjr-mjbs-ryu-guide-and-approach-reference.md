---
specdojo:
  id: prj-0001:pjr-mjbs-ryu-guide-and-approach-reference
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-16T14:16:19Z"
  due_on: null
  commit_type: docs
  commit_scope: guides
---

# PJR-MJBS 流のガイドを独立した区分に置き、approach の一覧をリファレンスへ分ける

## 1. 概要

流のガイドが「型で作る」の中にあって見つけにくいため、メニューの区分を分け、半分以上を占める approach の一覧をリファレンスへ移す

## 2. 入力

- 流のガイド（ryu-guide）は PJR-A45T で独立させてある。メニューは「型で作る」「流を選ぶ」「技で回す」の3つに分ける案を indie が承認した
- 2026-12-16、indie が起票から実行、cli の手元の develop への取り込み、close までを承認した。push とリリースは含まない

## 3. 完了条件

- 文書サイトのガイドのメニューが、「型で作る」「流を選ぶ」「技で回す」の 3 つに分かれ、流のガイド（`ryu-guide`）が「流を選ぶ」にある（`packages/docs-site/.vitepress/sidebar-config.ts`）。この並びのテストがある。
- `approach` の一覧を、新しいリファレンス `docs/ja/specdojo/references/approach-reference.md`（ID は `specdojo:approach-reference`、H1 は「approach リファレンス」）へ移している。6 つの分類、値ごとの流の名前・参照方針・対応するテンプレートの表と、一覧に付く図を含む。移す前と後で、`approach` の値と、対応するテンプレートの対応に漏れも変化もない。
- 流のガイドには、`approach` の選び方（判断の図）、守破離の考え方、代表的な使い分け、参照の共通原則、カタログなしの進め方、型のメンテナンスの進め方、review への適用が残る。一覧はリファレンスへの参照にし、同じ表を 2 か所に置かない。
- 流のガイドの冒頭だけで、流とは何か、型・技とどう違うか、迷ったときに最初に選ぶものが分かる。語の定義の正本は全体概要ガイドのままとする。
- 流のガイドの ID とファイル名は変えない。
- 流のガイドを参照している文書とコードのうち、一覧を指すものは新しいリファレンスへ、選び方を指すものは流のガイドへ向いている。見出しの名前で参照している箇所に、なくなった見出しを指すものがない。
- 全体概要ガイドの文書の案内と、リファレンスのメニューに、新しいリファレンスへの導線がある。
- `approach` の値・意味・参照方針・実行の動きは変えない。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に、区分と利用者向けの行の文案を書いている。
- 英語の翻訳（`docs/en/`）、依存、`package.json` は変えない。試行のファイルを残さない。
- 上に挙げた範囲の外を直す必要が出たら、直さずに対応結果へ書く。決めていないことが要るなら、推測で決めずに止める。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。grade は run の後にオーケストレーターが流す。

## 4. 作業内容

| No  | 作業                                                 | 担当               | 状態 | メモ |
| --- | ---------------------------------------------------- | ------------------ | ---- | ---- |
| 1   | 完了条件の内容を直す                                 | DEV                | open | -    |
| 2   | 差分を読み、実物で確かめて cli の develop へ取り込む | オーケストレーター | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
