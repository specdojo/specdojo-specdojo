---
specdojo:
  id: prj-0001:pjr-xdh9-cross-document-reading-pass
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-22T16:07:18Z"
  derived_from:
    - PJR-MSTH
    - PJR-5C60
---

# PJR-XDH9 採点の前に一式を通して読み、文書の間を突き合わせる段を作る

## 1. 概要

種類・状態・条件・用語と業務の範囲を、複数の文書にまたがって確かめる段を schedule と todo から流せるようにする

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- 採点の前に、複数の文書を一式として通して読む段を、schedule と登録簿の todo のどちらからも流せる。今の `cross_deliverable_passes` と `cross-deliverable-dedup` の仕組みに載せられるかを先に確かめ、載せられるなら新しい仕組みを作らない。選んだ形と理由を対応結果に書く。
- その段の plan が、次を確かめるよう指示する: 種類・状態・条件・用語の 4 つが文書の間で合っているか。題材の業務として範囲に漏れや余りがないか。その文書に書くべきことか。事実の台帳があれば、台帳と合っているか。
- 見つけた食い違いは、関係する文書・箇所・どちらが正しいと考えるか・直す先が分かる形で残る。根拠が無く決められないものは直さず、`question` に上げる候補として分けて残る。
- ID と参照の突き合わせのうち機械で確かめられるもの（同じ ID の名称の違い、参照先に無い ID など）は、既存の検査で足りるかを調べ、足りないものの一覧を対応結果に書く。検査の実装は、小さく収まるものだけこの項目で行い、残りは起票の案にする。
- 実際の一式で試してある: きぬやの会計の完成例の一式に流し、見つけたものを対応結果に書く。PJR-9NRN の一式（cli のブランチ `feature/prj-0001/doc-trial-specdojo-itself` の `docs/ja/trials/specdojo-itself/`。読むだけ）にある、分かっている食い違い 3 件を拾えるかも確かめる。実物の agent を流せないときは、plan を作るところまでを確かめ、実行はオーケストレーターに申し送る。
- 新しい `approach` などの値を足すときは、schema・リファレンス・テストも合わせる。
- 確かめ方: 整形・lint・関係する単体テストを流す。全件のテストと `docs:build` は親の検証とオーケストレーターが確かめるので、流せないことだけを理由に incomplete にしない。全件のテストは報告の validations に載せない。
- `CHANGELOG.md` と保護された設定は変えず、対応結果に「CHANGELOG に書く事項」を書く。新しく作る文書の `status` は draft にする。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
