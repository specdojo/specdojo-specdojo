---
specdojo:
  id: prj-0001:pjr-g5km-security-requirements-docs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-29T00:08:24Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-K34B
---

# PJR-G5KM セキュリティの要件を nfr-index と nfr-security-safety に書く

## 1. 概要

守るもの・脅威・主体ごとの権限・合否の基準・守らない範囲を要件として定め、仕様と設計の元にする

## 2. 入力

- 受け持ちの分担・守りの 4 種類・対応の基準は PJR-K34B の決定と、PJR-C1BV の対応結果
- 今の守りの説明は `cli:docs/ja/specdojo/guides/exec-config-guide.md` の「agent 権限とプロンプトインジェクション対策」、`cli:docs/ja/product/040-system-design/sysd-cross-cutting-policy.md` の `scp-SEC-001`・`scp-SEC-002`・`scp-GIT-004`
- 作成の決まりは `nfr-index-rulebook` と `nfr-security-safety-rulebook`。カタログの項目は `dct-non-functional-requirements` にある
- 許可した `npm test` などは agent の書いたコードを動かすため、許可の設定だけでは作業ツリーの外の読み書きと通信を防げない。この前提を脅威に入れる
- ほかの非機能要件 7 分冊は、まだ書かれていない。`nfr-index` では未作成と分かるように示し、中身を創作しない

## 3. 完了条件

- `cli:docs/ja/product/060-non-functional-requirements/nfr-index.md` と `cli:docs/ja/product/060-non-functional-requirements/nfr-security-safety.md` があり、それぞれの rulebook の構成に合う。`status` は `draft`
- 守るもの、想定する脅威、対象の境界、主体（利用者・オーケストレーター・executor・reporter・runner・外部の文書）ごとの許す操作と許さない操作が表で分かる
- PJR-K34B の受け持ちの分担と「SpecDojo が守らない範囲」が、読む人に誤解なく書いてある。許可の設定があれば安全と読める文が無い
- 要件は、守りの 4 種類（SpecDojo 自身の経路・次の agent の権限・統合の内容・記録）に対応し、件数などの基準で合否を判定できる。「agent の書いたコードを、確かめる前に広い権限で動かさない」を要件に含む
- 今の実装で満たせていない要件は、満たせていないと分かるように例外か未決事項に書く。代替統制と期限は、決まっていなければ未決のまま示す
- 残る弱点は種類と対策までにとどめ、未修正の穴の再現の手順を書かない
- 保護された設定と `CHANGELOG.md` は変えない。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                       | 担当 | 状態 | メモ |
| --- | ---------------------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の守りの説明と決定を読み、要件に整理する                 | ARC  | open | -    |
| 2   | 2 つの文書を書く                                           | ARC  | open | -    |
| 3   | 満たせていない要件と、利用者が決めることを対応結果に挙げる | ARC  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
