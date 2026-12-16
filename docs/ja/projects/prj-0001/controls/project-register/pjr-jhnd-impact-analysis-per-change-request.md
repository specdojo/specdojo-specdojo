---
specdojo:
  id: prj-0001:pjr-jhnd-impact-analysis-per-change-request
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
  registered_at: "2026-12-16T14:15:26Z"
  due_on: null
  commit_type: docs
  commit_scope: kata
---

# PJR-JHND 影響調査を変更要求ごとに作れるように、置き場・ファイル名・ID・参照の規則を定める

## 1. 概要

影響調査がプロジェクトに1組の前提で、2件目の変更要求で名前がぶつかるため、変更要求ごとの置き場と名前、個票の参照、カタログの扱いを定める

## 2. 入力

- 置き場と名前の案は、命名標準・ドキュメント構成・カタログの規則と照らして整合を確かめた（2026-12-16）。個票の ID は topic まで含めないと索引で解決できないことを試して確かめた。移行計画のカタログは imp-business と imp-data を前提にしている
- 2026-12-16、indie が起票から実行、cli の手元の develop への取り込み、close までを承認した。push とリリースは含まない

## 3. 完了条件

- 影響調査の置き場と名前を、次の 2 つの場面に分けて定めている。正本は命名標準と 4 つの rulebook（業務・データ・インターフェース・運用）とし、ほかの文書は参照か例だけにする。
  - プロジェクト全体の導入・変更: 今の形のまま（`050-impact-analysis/` の直下の `imp-business.md`、ID は `<project-id>:imp-business`）。
  - 個別の変更要求: 置き場は `050-impact-analysis/pjr-xxxx-<topic>/`（個票のファイル名から拡張子を除いた名前）、ファイル名は `imp-business-pjr-xxxx.md`、ID は `<project-id>:imp-business-pjr-xxxx`。データ・インターフェース・運用も同じ形とする。
- 変更要求ごとの文書の追補は `imp-business-pjr-xxxx-<term>` の形とし、プロジェクト全体の文書の追補（`imp-business-<term>`）と見分けられる。
- `based_on` に書く個票の ID を、topic まで含む正式な ID（`<project-id>:pjr-xxxx-<topic>`。同じプロジェクトでは `<project-id>:` を省ける）に改めている。topic のない短い形は文書の索引で解決できないため使わない。4 つの rulebook と sample が揃っている。
- プロジェクト全体の場面で個票がないときに `based_on` へ何を書くかが、rulebook から読み取れる。
- 変更要求の個票と影響調査の関係が、登録簿の rulebook（`pjr-rulebook`）と変更要求の雛形（`pjr-change-request-template`）から読み取れる。小さな変更は個票の「影響評価」の表だけで済ませ、文書を分けたときは個票の「関連ドキュメント」から影響調査へリンクする。4 種のうち要るものだけを作る。分ける目安も書く。
- 変更要求ごとの影響調査は、その変更要求から起票した todo で作る（`derived_from` に変更要求を書く）ことが読み取れる。
- カタログの雛形（`dct-impact-analysis-template`）は、今の 4 行を残し、変更要求ごとの影響調査を反復成果物として 1 行足している（固定の `local_id` と、`imp-{area}-pjr-{sequence}` の形の `instance_id_pattern`）。この雛形から作ったカタログが `catalog validate` を通ることを、一時の場所で確かめている。移行計画の雛形の `depends_on` は変えない。
- 4 つの sample を、個別の変更要求の例として新しい ID の書き方・`based_on`・相互の参照に揃えている。sample 自身の ID とファイル名は変えない。
- ディレクトリの配置の説明（`directory-layout-reference`・`docs-structure-guide`）と成果物リファレンスの影響調査の節が、上の 2 つの場面と食い違わない。
- 文書サイトのメニューで `050-impact-analysis` が「影響調査」と表示される（`packages/docs-site/.vitepress/sidebar-config.ts`）。今の古い名前の対応は残す。既存のテストの形に合わせて確かめを足している。
- 非推奨の `imp-test` の rulebook と sample は変えない。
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
