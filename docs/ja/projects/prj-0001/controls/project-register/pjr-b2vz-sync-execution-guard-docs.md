---
specdojo:
  id: prj-0001:pjr-b2vz-sync-execution-guard-docs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  owner: ARC
  registered_at: "2026-12-29T04:00:23Z"
  derived_from:
    - PJR-KBH3
  depends_on:
    - PJR-Q8WC
    - PJR-HYGB
---

# PJR-B2VZ 実行の守りの要件・仕様・設計を、直した実装に合わせる

## 1. 概要

PJR-WNF1・PJR-Q8WC・PJR-HYGB で直した守りを文書に反映し、例外 nfr-sec-ex-002 を閉じる。0.23.0 に入れる

## 2. 入力

- 決定は PJR-KBH3。直すべき行は PJR-Q8WC の「仕様・設計で直すべき行」と、PJR-WNF1 の「残課題」にある
- 対象は `cli:docs/ja/product/` の `nfr-security-safety`・`sf-execution-guard`・`sysd-execution-security`。実装は変えない
- 統合先は 0.23.0 のブランチ

- PJR-HYGB の確かめで、`nfr-sec-008` の「確認の回避」の読み方が決まっていないと分かった。codex の `approval_policy="never"` は確認が要る操作を拒む指定であり、範囲を限る sandbox と組み合わせたものは違反と数えない。この読み方を要件に書く

## 3. 完了条件

- 例外 `nfr-sec-ex-002` が、解消した日と根拠（PJR-WNF1）を残して閉じてあり、「今は満たせていない」「未実装」の記述が実際に合う
- job の親の記録先と、作業ツリーを探す時点の停止の記録先が、要件と仕様で PJR-KBH3 の決定どおりになっている
- 設計の対応表で、要件ごとの守り・コード・テストが実在し、PJR-HYGB で足したテストが入っている
- 残る弱点は種類と対策までとし、直していない穴の再現の手順を書いていない
- `status` は変えない。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                   | 担当 | 状態 | メモ |
| --- | ---------------------- | ---- | ---- | ---- |
| 1   | 要件・仕様・設計を直す | ARC  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
