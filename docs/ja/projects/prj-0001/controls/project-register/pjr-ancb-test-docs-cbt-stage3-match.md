---
specdojo:
  id: prj-0001:pjr-ancb-test-docs-cbt-stage3-match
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
  registered_at: "2026-12-16T13:08:32Z"
  due_on: null
  derived_from:
    - PJR-6FRM
  commit_type: feat
  commit_scope: test-docs
---

# PJR-ANCB test-docs の CBT 向けの派生レポートの段 3（照合と診断）を実装する

## 1. 概要

テストの一覧を契約一覧・道筋の表・要求と照合し、対応のない契約やテストを診断として示す

## 2. 入力

- 設計の正本は PJR-6FRM の対応結果。段 1 は PJR-M6VJ で実装した（対応結果に申し送りがある）
- 2026-12-16、indie が 0.19.0 に段 2〜5 と PJR-QQRN を含め、実行から手元の develop への取り込みと close まで進めることを承認した

## 3. 完了条件

- PJR-6FRM の設計の段 3（照合と診断）を cli の `src/test-docs/cbt/` に実装している: 収集一覧のテストを、契約一覧・道筋の表・要求（母集団を含む）と照合し、設計の「照合と診断」の種別の診断を返す。
- 設計の診断の表の種別のうち、結果に関わる `duplicate-result`・`uncollected-test` を除く各種別に、当たる例と当たらない例のテストがある。契約と道筋が互いの表に影響しないことのテストがある。
- 母集団の表にも、母集団から外す表にもない要求の項目（検討漏れ）を、新しい種別 `requirement-unlisted` として示す。既定では失敗にしない。当たる例と当たらない例のテストがある。
- 置き場が入れ子の行（`tests/a/` と `tests/a/b/`）に同じ契約名があるときは、両方に当たるテストを `ambiguous-contract` とし、推測で片方に結ばない。
- 母集団の表の文書 ID（`specdojo.id` の全体）と、tag の短縮 ID を、要求文書の `fullId` と `docId` で結ぶ。短縮 ID が衝突するときは検査不能とし、別名の付け方を案内する。
- 段・頻度と `suites` を結び、結べない行を `no-suite`、`in_scope: false` の行を「この run の対象外」、`evidence: external` の行を「別の検査」として区別して返す。どれも合格に数えない。
- 設計の受入の例 E1〜E6 をテストにしている。E5 は照合の側（`uncollected-file`）だけを見る。
- 並びを、契約と道筋は文書の順、テストはファイル・行・名前の順に固定する。
- 結果の読み取り・出力・`--fail-on` の引数は段 4・段 5 で作る。`generate` の今の止まり方、コマンドリファレンス、`CHANGELOG.md`、`src/test-docs/command.ts` は変えない。段 2（収集）が同時に進むため、`collect` に関わるファイルを作らない。
- 設計（PJR-6FRM の対応結果）と違う形にする必要が出たら、違いと理由を対応結果に書く。決めていないことが要るなら、推測で決めずに止める。
- 旧形式（`kind` のない設定）の出力・診断・終了コードは変えない。旧形式の既存のテストが期待値を変えずに通る。
- 依存と `package.json` は変えない。試行のファイルを作らない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業                                              | 担当               | 状態 | メモ |
| --- | ------------------------------------------------- | ------------------ | ---- | ---- |
| 1   | 完了条件の機能を実装する                          | DEV                | open | -    |
| 2   | 完了条件のテストを書く                            | DEV                | open | -    |
| 3   | 差分を読み、実物の入力で確かめて develop へ入れる | オーケストレーター | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
