---
specdojo:
  id: prj-0001:pjr-xrd5-experimental-patch-policy
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-19T04:38:03Z"
  due_on: "2027-01-05"
---

# PJR-XRD5 experimental の変更をどの版で出すかを安定度の区分に書く

## 1. 概要

experimental の不具合の直しや名前・オプションの変更はパッチでも出してよく、stable にかかわる変更と新しい機能はマイナーで出す、という分け方をコマンドリファレンスの安定度の区分に足す。

## 2. 入力

- indie の判断（2026-12-19）: experimental（attach など）の変更はパッチリリースでもよい。
- 分け方の案: experimental の不具合の直しはパッチ。experimental の名前・オプション・出力の変更はパッチでもよいが CHANGELOG に書く。stable にかかわる変更と新しい機能はマイナー。

## 3. 完了条件

- `cli:docs/ja/specdojo/references/command-reference.md` の「安定度の区分（stable / experimental）」に、変更をどの版で出すかの分け方がある。
  - experimental の不具合の直しは、パッチで出してよい。
  - experimental の名前・オプション・出力の変更は、パッチで出してよいが、変更履歴に書く。
  - stable にかかわる変更と、新しい機能は、マイナーで出す。
- 同じ章の experimental の説明（「次の版で変わることがある」という趣旨の文）と食い違わない。版の番号の決まりを書いたほかの文書（リリースの手順など）があれば、食い違いが無いかを確かめ、直す必要があるものを対応結果に書く。
- 決まりを増やさない。上の 3 つに無い場合（stable の不具合の直しなど）で、今の文書から扱いが読み取れないものは、書き足さずに対応結果に挙げる。
- 文書だけの変更とし、コードは変えない。
- 日本語の文書を変えたら、同じ箇所の英語版（`docs/en/` の対応する文書）も訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。訳を直さずにハッシュだけを合わせない。
- 公開済みの版の変更履歴は変えない。`CHANGELOG.md` も変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（影響が無ければ「なし」）。
- 保護された設定（`package.json`・`lefthook.yml`・`.specdojo/`・`.agents/` など）の変更が要るときは、書き換えずに、案を個票の対応結果と報告の `handoff` に書く。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストと `docs:build` は executor が流さず、報告の validations にも載せない。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
