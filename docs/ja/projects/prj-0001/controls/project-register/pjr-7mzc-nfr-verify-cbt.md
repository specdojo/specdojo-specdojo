---
specdojo:
  id: prj-0001:pjr-7mzc-nfr-verify-cbt
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: BA
  registered_at: "2026-12-13T23:06:39Z"
  completed_at: "2026-12-14T23:54:27Z"
  conclusion: nfr の 8 種類と index の rulebook・sample の検証先を、deprecated の総合テスト（stc）から cbt-contracts の「サービスの品質」の行とそれを確かめるテストへ切り替えた（cli 7bbd4a7）。grade（rubric v3）の needs-work は大半が切り替えと別の既存の内容の指摘で、別の todo で扱う
  derived_from:
    - PJR-KV9V
---

# PJR-7MZC nfr の rulebook と sample の検証先を、総合テスト（stc）から Contract-Based Testing の型へ切り替えるかを決めて直す

## 1. 概要

nfr の 8 種類の rulebook と sample が検証先として deprecated の stc-* を指している。サービスの品質の契約として cbt-contracts の行へ切り替える案を出し、決めて直す

## 2. 入力

- PJR-KV9V の残課題（2026-12-14）。PJR-878A で非機能はサービスの品質の契約と決めた

## 3. 完了条件

- 方針は PJR-878A の決定（非機能はサービスの品質の契約）に従う。nfr の 8 種類の rulebook と sample（`nfr-index` を含む、cli の `docs/ja/specdojo/rulebooks/nfr-*.md`・`docs/ja/specdojo/samples/nfr-*.md`）で、検証先として deprecated の総合テスト（`stc`・`stc-index`）を指す記述を、cbt-contracts の契約一覧の「サービスの品質」の行と、その行を確かめるテスト（cbt-test-code）へ切り替えている。
- sample の検証先の例が、cbt-contracts の sample の「サービスの品質」の節の行と矛盾しない。新しい契約の ID を作るときは、cbt-contracts の rulebook の ID の書き方に従う。
- 切り替えの後、nfr の rulebook・sample に deprecated の試験の型（`stc`・`stc-index`・`atc`・`itc`・`utc`・`etc`・`tsp-index` とその index）への参照が残っていない（`grep` の結果を対応結果に書く）。
- nfr の rulebook の判断の基準（何を非機能の要求として書くか）は変えない。検証先の記述の切り替えに限る。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。
- 型の grade は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                                   | 担当               | 状態 | メモ                                                                                   |
| --- | ------------------------------------------------------ | ------------------ | ---- | -------------------------------------------------------------------------------------- |
| 1   | PJR-878A に従って検証先を決める                        | BA                 | done | サービスの品質の契約の行と、その行を確かめるテストへ接続する                           |
| 2   | NFR の rulebook と sample の検証導線を切り替える       | BA                 | done | 8 カテゴリと index の 9 組・18 ファイル。要求の判断基準・基準値は維持した              |
| 3   | 性能の完成例との整合と旧試験の型への参照残存を確認する | BA                 | done | 性能の既存 2 行の ID・配置と一致。旧試験の型への参照は 0 件                            |
| 4   | 整形と executor に適用される検証を実施する             | BA                 | done | Prettier・差分検査・カタログ検証・要求と基準の維持の照合が成功。親検証は runner が実施 |
| 5   | 型を grade する                                        | オーケストレーター | open | 完了条件の指定に従い、run の後に実施する。executor では起動しない                      |

## 5. 対応結果

PJR-878A の決定に従い、NFR の検証先を `cbt-contracts` の「サービスの品質」の行と、その行を確かめるテストへ切り替えた。契約一覧の行は正本の文書 ID と要件 ID で識別し、テストの実装・結果の記録は `cbt-test-code` に従う。

変更した成果物:

- cli の `docs/ja/specdojo/rulebooks/nfr-*-rulebook.md` の 9 ファイル（index、reliability、availability、maintainability、integrity、security-safety、performance、operations、usability）。index に共通の検証導線をまとめ、各分冊の検証先・改定時の追従先を接続した。非機能として何を書くかの判断基準は維持した。
- cli の `docs/ja/specdojo/samples/nfr-*-sample.md` の同じ 9 ファイル。契約の正本の箇所、テストの置き場、点検・レビュー・訓練の記録への導線を示した。性能は既存の `SAC-PERF-01`（`nfr-perf-001`）と `SAC-PERF-02`（`nfr-perf-003`）の行と配置を維持した。既存の完成例にない行は、本システム用の未作成の契約一覧とテストの例として区別した。要求の基準値・未決の基準の扱いと、人が確かめる方法・頻度は維持した。
- 本個票の作業内容・対応結果・関連文書。対象の「8 種類」は 8 カテゴリを指し、指定された glob の実際の範囲は index を含む 9 組・18 ファイルだったため、すべてを切り替えた。

検証結果:

- 参照の検索（grep 相当）: cli で `rg -n -i '\b(stc|atc|itc|utc|etc|tsp)(-index)?\b' docs/ja/specdojo/rulebooks/nfr-*.md docs/ja/specdojo/samples/nfr-*.md` を実行し、出力なし・終了コード 1（一致 0 件）。index の大文字の見出しを含め、旧試験の型への参照は残っていない。
- Prettier の整形と `git diff --check` が成功。18 ファイルの frontmatter、sample の要求表（index はカテゴリ一覧）、rulebook の判断基準（6.1〜6.3）を変更前と照合し、空白以外の変更がないことを確認した。追加した wiki link の ID は実在し、性能の 2 契約の ID とテストの置き場は CBT の完成例と一致した。
- `npx specdojo catalog validate --project prj-0001` は終了コード 0。未作成文書の `based_on` を検証できない既存の警告がある。

申し送り: 型の grade は完了条件どおり run の後にオーケストレーターが実施する。親検証の結果は runner が記録する。判断保留・保護設定の変更提案はない。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-878a-contract-based-testing-kata|PJR-878A]]、[[prj-0001:pjr-kv9v-cbt-switchover|PJR-KV9V]]
- 検証導線の正本: [[specdojo:nfr-index-rulebook|非機能要件インデックス 作成ルール]]、[[specdojo:cbt-contracts-rulebook|契約一覧 作成ルール]]、[[specdojo:cbt-test-code-rulebook|テストの実装の決まり 作成ルール]]、[[specdojo:cbt-policy-rulebook|テスト方針 作成ルール]]
- 完成例: [[specdojo:nfr-index-sample|非機能要件インデックス]]、[[specdojo:cbt-contracts-sample|契約一覧]]、[[specdojo:cbt-test-code-sample|テストの実装の決まり]]
