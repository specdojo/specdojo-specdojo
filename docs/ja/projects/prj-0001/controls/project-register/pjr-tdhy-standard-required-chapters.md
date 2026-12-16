---
specdojo:
  id: prj-0001:pjr-tdhy-standard-required-chapters
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: decided
  priority: medium
  owner: ARC
  registered_at: "2026-12-16T21:33:18Z"
  completed_at: "2026-12-16T21:33:53Z"
  conclusion: 省略できるのは任意の章だけとし、記述標準は基本方針の章を不要とする
  derived_from:
    - PJR-VD9B
---

# PJR-TDHY 標準で省略できるのは任意の章だけとし、記述標準は基本方針の章を不要とする

## 1. 背景

採点（2026-12-17）で、`standard-authoring-standard` の「不要な章は省略可」と、表の必須（`○`）の指定が食い違うと指摘された。この標準自身にも、必須の `基本方針` の章がない。非推奨を除く 15 件のうち、`基本方針` の章がないのは、記述標準 6 件と、`共通原則` の章を持つ `document-metadata-standard` の 7 件である。

## 2. 検討した選択肢

1. 省略できるのは任意の章だけとする。記述標準は `基本方針` の章を不要とする。
2. 必須の章も、省略理由を書けば省略できるものとする。
3. 記述標準にも `基本方針` の章を足す。

## 3. 決定内容

案 1 とする。省略できるのは `任意` の章だけで、必須の章は省略しない。記述標準（`*-authoring-standard.md`）は例外とし、`基本方針` の章も省略理由も書かなくてよい。

## 4. 採択理由

今の文書の実態にいちばん近く、章を足して回らずに、適合しているかを判定できるようになるため。

## 5. 承認

indie が 2026-12-17 に、オーケストレーターの推奨（案 1）を承認した。

## 6. 影響範囲とフォローアップ

- cli の `standard-authoring-standard` の `標準章構成` に反映する。
- `document-metadata-standard` は記述標準でなく、`基本方針` の代わりに `共通原則` の章を持つ。章名を合わせるかは、手直しの結果とあわせて判断する。
- `rulebook-authoring-standard` と `recipe-authoring-standard` にも「不要な章は省略可」の同じ文がある。この決定の範囲には含めず、手直しの後に判断が要る指摘の一覧へ載せる。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
