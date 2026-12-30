---
specdojo:
  id: prj-0005:pjr-01x5-repository-split-history
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0005:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: PM
  registered_at: "2026-12-30T17:01:48Z"
  due_on: null
  derived_from:
    - prj-0001:PJR-6E75
---

# PJR-01X5 リポジトリを分けた経緯の分析の下書きを作る

## 1. 概要

開発の履歴から分かったことを、ほかの人も使える形で残すため

## 2. 入力

- 読む記録は、隣の作業ツリー ../specdojo-specdojo の docs/ja/projects/prj-0001/controls/project-register にある個票。PJR-DK3Q・PJR-6JE3（分ける決定）、PJR-S3PZ・PJR-2BMJ（移行と記録）、PJR-R2R4・PJR-6MVW・PJR-4FZY（監査）、PJR-KD66・PJR-CT5Q（その後の決定）から始める
- 個票の公開の URL は https&#58;//github.com/specdojo/specdojo-specdojo/blob/project/prj-0001/develop/docs/ja/projects/prj-0001/controls/project-register/（ファイル名）の形。&#58; はコロンに直して書く
- 元の記録は読むだけで、変えない

## 3. 完了条件

- `specdojo-research:docs/history/repository-split-2026-12.md` に、1 つだったリポジトリを、プロジェクト・CLI・VS Code の拡張に分けた経緯の分析がある
- 分ける前の困りごと、比べた案、決めたこと、移した順番、移した後に見つかった問題、直し方が、時系列で分かる
- その後の「プロジェクトリポジトリは 1 つのまま使い、重さは記録を減らして直す」という決定と、共通の設定だけの `main` を作った経緯まで書いてある
- 事実の一つひとつに、もとになった登録簿の項目か commit がある。項目は、GitHub の公開の URL へのリンクで書く
- 事実と、そこから言える教訓が、別の節になっている。教訓は、ほかの人が自分のリポジトリを分けるときに使える形で書き、当てはまらない場合も書いてある
- 確かめられなかったことが書いてある。記録に無い理由を推測で補っていない
- `specdojo-research:docs/writing-rules.md` の書き方に従っている。公開していないリポジトリの名前・場所・中身は書いていない
- `specdojo-research:README.md` の一覧に、この文書が載っている

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ |
| --- | ------------------------------ | ---- | ---- | ---- |
| 1   | 記録を読み、経緯の下書きを作る | PM   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
