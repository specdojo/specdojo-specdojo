---
specdojo:
  id: prj-0001:pjr-v0cg-retire-slidev-option
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: change-request
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-12-26T08:46:24Z"
  derived_from:
    - PJR-84F7
---

# PJR-V0CG Slidev を devcontainer の full から外し、--slidev を非推奨にしてガイドの手順に移す

## 1. 変更要求

Slidev は記録用リポジトリの多くの利用者に使い道がなく、文書を作る外部の道具で専用のオプションがあるのは --slidev だけである。full から外し、--slidev を非推奨にして、入れ方を型（kata）のガイドに移す。PJR-84F7 の決定の見直し

## 2. 入力

- 利用者の指摘（2026-12-26）: Slidev はプロダクト側ならわかるが、記録用のリポジトリには不要ではないか。--slidev だけを付けて入れるのも例外的ではないか
- 経緯: PJR-84F7（2026-10-25 に利用者が承認）で、coderdojo-lessons の要望に応えて --slidev を加え、full では既定で入れるようにした
- 確認（2026-12-26、specdojo 0.21.0）: init・config scaffold・devcontainer scaffold のほかのオプションは、SpecDojo を動かす環境か SpecDojo の機能を足すもの。--slidev の整形の設定は docs/ja/specdojo の samples と templates のスライドの型だけが対象で、テーマと部品は今も利用者が用意する
- 案 A: full から外し、--slidev は残す。今の使い方は変わらないが、例外と npm ci の修正が残る
- 案 B（起票時の推奨）: full から外し、次の版で --slidev を非推奨と案内し、その後の版で廃止する。入れ方と、整形・検査の設定は型（kata）のガイドに書く。導入済みの設定は変えない
- 関連: PJR-KYX0（full で npm ci が失敗する）は、--slidev が残る間は修正が要る。PJR-26KJ（道具を recommended に移す）と合わせると、full に残るのは Ollama と cron になる。PJR-2ZMY の記述も合わせる。期限は未定
- 仕分け（2026-12-26、specdojo-orchestrator）: 理由: PJR-84F7 の決定の見直しのため、indie の判断を求める。勧めは案 B

## 3. 影響評価

| 観点         | 影響                                                                                                                                           |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| スコープ     | `full` の preset、`--slidev`（`init`・`config scaffold`・`devcontainer scaffold`）、型のガイド、コマンドリファレンス。導入済みの設定は変えない |
| スケジュール | 次の版で非推奨と案内し、その後の版で廃止する。急がない                                                                                         |
| コスト       | 小。コードは案内の追加と既定の変更、文書は日英の書き直し                                                                                       |
| 品質         | `full` で依存の導入が失敗する原因が 1 つ減る。専用のオプションという例外が無くなる                                                             |
| 運用         | `full` を選んで Slidev を使っていた人は、ガイドの手順で自分で足す。移行の注意に書く                                                            |

オーケストレーターのお勧めは案 B（`full` から外し、次の版で非推奨、その後の版で廃止）。案 A は、使う人の少ない例外を保ち続けることになる。非推奨の間は `--slidev` の動きを変えない。

## 4. 審査・決定

| 項目     | 内容                                                                                       |
| -------- | ------------------------------------------------------------------------------------------ |
| 審査結果 | 承認（案 B）                                                                               |
| 決定者   | indie（PO）                                                                                |
| 決定日   | 2026-12-26                                                                                 |
| 実施条件 | 非推奨の間は `--slidev` の動きを変えない。導入済みの設定は変えない。廃止はその後の版で行う |

## 5. 実施追跡

| 項目     | 内容                                                                                     |
| -------- | ---------------------------------------------------------------------------------------- |
| 実施担当 | DEV（PJR-DRY5）                                                                          |
| 実施期限 | 2027-01-05                                                                               |
| 完了条件 | `full` から Slidev が外れ、`--slidev` が非推奨の案内を出し、入れ方が型の活用ガイドにある |
| 対応結果 | 実装中（PJR-DRY5）。`--slidev` の廃止は、その後の版で別に起票する                        |

## 6. 関連ドキュメント

- [[prj-0001:pjr-dry5-slidev-option-deprecation]]
- [[specdojo:kata-guide]]
