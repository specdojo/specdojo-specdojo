---
specdojo:
  id: prj-0001:pjr-c1bv-agent-trust-boundary
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-28T12:52:39Z"
  block_reason: "executor rate limit reached; rate limit fallback: fable-executor -> opus-executor at 2026-12-28T13:56:19.210Z"
  derived_from:
    - PJR-WA2R
---

# PJR-C1BV agent の実行の守りで、SpecDojo が受け持つ範囲と受け持たない範囲を整理する

## 1. 概要

保護対象を 1 つずつ足し続けないように、SpecDojo・実行環境の sandbox・利用者の受け持ちを決め、足すかどうかの判断の基準を作る。入れる版は 0.23.0。

## 2. 入力

- 0.22.3 の外部のレビュー（2026-12-28、ChatGPT）は、実行環境は OS・Dev Container・agent の sandbox、開発の過程の整合性は SpecDojo が受け持つと整理し、保護対象の個別の追加を続けないことを勧めた
- 今の説明は exec 設定ガイドの「agent 権限とプロンプトインジェクション対策」にある。0.22.1〜0.22.3 で足した守りと、比べない範囲もそこに書いてある

## 3. 完了条件

- 受け持ちの分担の案と、新しい抜け道が見つかったときに「直す・文書に書く・何もしない」を選ぶ基準の案を、対応結果に書いてある
- 今ある守りを基準に当て、残すもの・まとめられるもの・やめてよいものを挙げてある
- ガイドのどこを直すかの差分の案がある。採るかは利用者が決めるため、ガイドと実装は変えない
- 検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
