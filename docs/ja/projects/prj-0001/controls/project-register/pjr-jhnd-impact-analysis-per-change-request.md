---
specdojo:
  id: prj-0001:pjr-jhnd-impact-analysis-per-change-request
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-16T14:15:26Z"
  due_on: null
  completed_at: "2026-12-16T15:52:35Z"
  conclusion: 影響調査を、プロジェクト全体と変更要求ごとに分けて作れる規則にした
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

| No  | 作業                                                 | 担当               | 状態 | メモ                                              |
| --- | ---------------------------------------------------- | ------------------ | ---- | ------------------------------------------------- |
| 1   | 完了条件の内容を直す                                 | DEV                | done | 対応結果に記載                                    |
| 2   | 差分を読み、実物で確かめて cli の develop へ取り込む | オーケストレーター | done | 確かめて cli の develop へ取り込んだ（`16f27dd`） |

## 5. 対応結果

### 5.1. 実施内容

- 命名標準と 4 つの rulebook（業務・データ・インターフェース・運用）に、プロジェクト全体と個別の変更要求の 2 つの場面の置き場・ファイル名・文書 ID・追補の形を定めた。プロジェクト全体の追補の `<term>` は `pjr-` で始めない。
- `based_on` の個票の ID を、topic まで含む正式な ID に改めた。プロジェクト全体の場面で個票がないときは、業務は根拠にしたプロジェクト定義の文書（例: `<project-id>:prj-scope`。カタログの `depends_on` に先に加える）、ほかの 3 種は `<project-id>:imp-business` を書く。
- `pjr-rulebook` に「変更要求と影響調査」の節を足し、分ける目安、要るものだけを作ること、`derived_from` を持つ todo で作ること、個票からのリンクを定めた。変更要求の雛形には案内のコメントを足した。
- カタログの雛形に、反復成果物の行 `imp-change-request`（`imp-{area}-pjr-{sequence}`）を足した。今の 4 行と移行計画の雛形は変えていない。
- 4 つの sample を、変更要求 `PJR-C4A1` の例として新しい ID の書き方にそろえた。
- ディレクトリの配置の説明、成果物リファレンス、文書サイトのメニューを合わせ、メニューの確かめのテストを足した。

### 5.2. 確かめたこと

一時ディレクトリに project を作り、cli の worktree の実装で確かめた。

| 確かめたこと                                                                    | 結果                                                   |
| ------------------------------------------------------------------------------- | ------------------------------------------------------ |
| 雛形から作ったカタログの `catalog validate`                                     | 終了コード 0（未作成の文書の警告だけ）                 |
| 変更要求ごとの文書 2 件と個票の `index build`                                   | topic まで含む個票の ID と、新しい文書 ID が索引に載る |
| `based_on` に topic のない短い形を書いたとき                                    | `catalog validate` が「解決できません」で失敗          |
| `based_on` に `prj-scope` を書き、`imp-business` の `depends_on` に加えないとき | 推移閉包の外としてエラー                               |
| 同じく `depends_on` に加えたとき                                                | 終了コード 0                                           |
| 変更要求の雛形からの `register add` と `register build`                         | 終了コード 0                                           |

### 5.3. CHANGELOG に書く事項

- 区分: 変更
- 文案: 影響調査（`imp-business`・`imp-data`・`imp-interface`・`imp-operations`）を、変更要求ごとに作れるようにしました。個別の変更要求の影響調査は `050-impact-analysis/pjr-xxxx-<topic>/` に `imp-business-pjr-xxxx.md` の形で置き、文書 ID は `<project-id>:imp-business-pjr-xxxx` とします。プロジェクト全体の影響調査の置き場と名前は変わりません。`based_on` に書く個票の ID は、topic まで含む形（`<project-id>:pjr-xxxx-<topic>`）に改めました。影響調査を文書に分ける目安は `pjr-rulebook` に足し、成果物カタログの雛形 `dct-impact-analysis-template.yaml` には変更要求ごとの影響調査の行 `imp-change-request` を足しています。既存の project は、必要ならこの行をカタログに写してください（PJR-JHND）。

### 5.4. 判断と申し送り

- _ASSUMPTION_: `imp-change-request` は `kind: control` とした。`work` は固定の `path` が必須でスケジュール展開の対象になり、変更要求から起票した todo で作る決まりと合わないため。
- カタログの `rulebook` は 1 件しか書けないため、`imp-change-request` では省き、種類ごとの rulebook に従うことを `note` に書いた。`dct-rulebook` では省略は「必要だが未整備」を表すので、複数の rulebook を持つ反復成果物の書き方を決めるかは別に判断する。
- 範囲外で直していないもの:
  - `imp-interface-sample` の _ASSUMPTION_ が、非推奨の「影響調査（テスト）」を参照している。
  - カタログの雛形の `imp-operations` は `imp-business` だけに依存する。プロジェクト全体の場面で `based_on` に `imp-data` を書くと、推移閉包の外としてエラーになる。
  - 配置リファレンスの「050- 以降の成果物ドメイン」は、060 まで載せている今のツリーと合わない。
  - 文書サイトのメニューに、`040-current-state` と `060-migration-planning` の表示名がない。
  - 英語の翻訳（`docs/en/`）は今回の変更に追従していない。
- 試行に使った `jhnd.py`・`trial.config.ts`・`trial.test.ts` が project の worktree の `tmp/` に残っている。executor には削除が許可されなかった。Git の対象外だが、オーケストレーターが消す。

### 5.5. オーケストレーターの確認（2026-12-17）

- 差分を完了条件と 1 つずつ照らした。提案した形の文書が索引に載り、topic のない個票 ID が解決できないことは、起票の前に試して確かめた。
- 取り込み先のブランチで、文書サイトの組み立てとテスト 735 件が通った。

## 6. 関連ドキュメント

- [[specdojo:id-and-file-naming-standard|ID・ファイル命名標準]]
- [[specdojo:imp-business-rulebook|影響調査（業務）作成ルール]]
- [[specdojo:imp-data-rulebook|影響調査（データ）作成ルール]]
- [[specdojo:imp-interface-rulebook|影響調査（I/F）作成ルール]]
- [[specdojo:imp-operations-rulebook|影響調査（運用）作成ルール]]
- [[specdojo:pjr-rulebook|プロジェクト登録簿 作成ルール]]
