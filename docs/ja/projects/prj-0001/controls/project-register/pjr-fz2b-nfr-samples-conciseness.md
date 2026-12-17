---
specdojo:
  id: prj-0001:pjr-fz2b-nfr-samples-conciseness
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T20:52:56Z"
  due_on: null
---

# PJR-FZ2B 非機能の手本 2 件の、運用と検証の章を減らす

## 1. 概要

可用性と機密性・安全性の手本で、運用・検証の章が上限を超えている

## 2. 入力

- 2026-12-18 の採点（kata-regrade-1218c）で needs-work

## 3. 完了条件

- `cli:docs/ja/specdojo/samples/nfr-availability-sample.md` と `nfr-security-safety-sample.md` の、文書の運用・検証の章の割合が採点の上限（30%）を下回っている。共通の正本にある説明の再掲と、同じ情報の繰り返しを参照に置き換えて減らす。20% 以下にできない場合は理由を対応結果に書く。
- 要件ごとの測定方法・判定時期・記録先と、`cbt-contracts-sample` に行がある要件・ない要件の区別（PJR-1WZS）は残っている。
- 指摘の正本は `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.<文書名>.yaml` とし、major を直す。minor は同じ箇所か明らかな誤りだけを直す。誤った指摘は直さず理由を書く。
- 分量を増やして解かない。外した説明は、参照先に同じ情報があることを確かめる。規則・要件・基準の意味、文書 ID・`status`、ほかの文書は変えない。決まりを変えないと解けない指摘は直さず、対応結果に選択肢を書く。
- `CHANGELOG.md`・依存・`package.json`・保護された設定は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。文書の検査は親の検証で、型の grade は run の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
