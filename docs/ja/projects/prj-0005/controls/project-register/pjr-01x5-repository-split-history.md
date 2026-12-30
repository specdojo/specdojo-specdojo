---
specdojo:
  id: prj-0005:pjr-01x5-repository-split-history
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0005:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: PM
  registered_at: "2026-12-30T17:01:48Z"
  due_on: null
  completed_at: "2026-12-30T17:13:58Z"
  conclusion: リポジトリを分けた経緯と教訓の下書きを作った
  derived_from:
    - prj-0001:PJR-6E75
---

# PJR-01X5 リポジトリを分けた経緯の分析の下書きを作る

## 1. 概要

開発の履歴から分かったことを、ほかの人も使える形で残すため

## 2. 入力

- 読む記録は、隣の作業ツリー `../specdojo-specdojo` の `docs/ja/projects/prj-0001/controls/project-register/` にある個票。PJR-DK3Q・PJR-6JE3（分ける決定）、PJR-S3PZ・PJR-2BMJ（移行と記録）、PJR-R2R4・PJR-6MVW・PJR-4FZY（監査）、PJR-KD66・PJR-CT5Q（その後の決定）から始める
- 個票の公開の URL は、`<https://github.com/specdojo/specdojo-specdojo/blob/project/prj-0001/develop/docs/ja/projects/prj-0001/controls/project-register/>` の後にファイル名を付けた形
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

| No  | 作業                           | 担当 | 状態 | メモ                                                                        |
| --- | ------------------------------ | ---- | ---- | --------------------------------------------------------------------------- |
| 1   | 記録を読み、経緯の下書きを作る | PM   | done | `specdojo-research:docs/history/repository-split-2026-12.md` と一覧への追加 |

## 5. 対応結果

2026-12-31 に、次を作った。

- `specdojo-research:docs/history/repository-split-2026-12.md`: 分ける前の困りごとから、共通の設定だけの `main` を作るまでの経緯（事実）、教訓と当てはまらない場合（見方）、確かめられなかったこと。
- `specdojo-research:README.md`: 「開発の履歴から分かったこと」の節を足し、文書を載せた。

記録の読み方:

- prj-0001 の個票は、GitHub に送信済みの `origin/project/prj-0001/develop`（`a2f102164`）の内容を読んだ。元の記録は変えていない。
- 入力に挙がった 9 件のほか、下書きの監査（PJR-4KJE・PJR-BNMA）、記録の軽量化（PJR-KFGX）、移した後の不具合 15 件などの個票も根拠にした。15 件と準備の項目の多くは、`conclusion` と、必要な箇所だけを読んだ。

申し送り:

- PJR-CT5Q は open のままで、prj-0000 と prj-0002 への適用が残る。文書には 2026-12-31 の時点の状態として書いた。
- 旧リポジトリの公開の `main` の `README.md` に、移り先の記載が見つからなかった。PJR-S3PZ の作業 11 は done になっている。prj-0001 の側で確かめるとよい。
- PJR-KD66 には、公開していないリポジトリに触れる記述があるため、文書ではその部分を書いていない。
- `status` は `draft` のままとした。公開の前に、教訓の節を人が読んで確かめる。

オーケストレーターの確かめ（2026-12-31）: リンク先の個票と commit がすべて実在すること、commit の時刻、主な数字（28,490 ファイル・46 件・18,000 ファイル・1,960 件・27,355 ファイル・172 件・15 件・13 回、軽量化の前後の値）が元の記録と合うことを確かめた。教訓の節は、公開の前に indie が読む。

## 6. 関連ドキュメント

- [[prj-0001:pjr-2bmj-repository-split-record|PJR-2BMJ]]: 移行の経緯と不具合の主な根拠。
- [[prj-0001:pjr-dk3q-split-product-repository|PJR-DK3Q]]・[[prj-0001:pjr-s3pz-move-to-split-repos|PJR-S3PZ]]: 分ける決定と、移す作業。
- [[prj-0001:pjr-kd66-project-repository-layout|PJR-KD66]]・[[prj-0001:pjr-ct5q-common-main-branch|PJR-CT5Q]]: その後の決定と、共通の `main`。
