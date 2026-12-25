---
specdojo:
  id: prj-0001:pjr-pe0w-glossary-lp-terms
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  registered_at: "2026-12-25T11:52:56Z"
  derived_from:
    - prj-0002:PJR-Z6NM
---

# PJR-PE0W LP と概要ガイドで使う 4 語の訳を用語集に足す

## 1. 概要

理解の負債・継続的仕様工学（CSpE）・道場・Spec道（仕様道）は、英語の文書と LP で訳が決まっているが 0.20.0 の用語集に見出しが無い。用語集に足すかを決めて反映する

## 2. 入力

- 案: 理解の負債 = comprehension debt、継続的仕様工学 = Continuous Specification Engineering (CSpE)、道場 = dojo、Spec道（仕様道） = Spec-Dō (the way of specification)。出典は英語の概要ガイドで、LP の英語のページも同じ訳を使っている
- 0.20.0 の用語集（v0.20.0 の `gl-*.yaml`）を検索し、4 語とも見出しが無いことを確かめた。道場は gl-planning.yaml の備考に出るだけである
- 合言葉「記して、形にして、磨き続ける。」の訳は Record, give it form, and keep sharpening it. である。用語ではなく文なので、用語集に入れるかは prj-0001 で決める。LP だけの売り文句と画面の部品の語は対象に含めない
- 仕分け（2026-12-26、specdojo-orchestrator）: 優先度の案は low（今は low）。理由: 訳の案と出典がそろっているため、feature ブランチに用意し、用語集に足すかは indie が朝に確かめてから develop へ取り込む

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
