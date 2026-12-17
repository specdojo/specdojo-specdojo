---
specdojo:
  id: prj-0001:pjr-vd9b-doc-grade-catalog-schedule
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: PM
  registered_at: "2026-12-16T14:53:53Z"
  due_on: null
  completed_at: "2026-12-17T23:39:50Z"
  conclusion: ガイドと標準 49 件を採点・手直しし、判断が要る指摘を利用者に示した。分割の 2 件は PJR-3WRM・PJR-KXR4 で実施した。
  derived_from:
    - PJR-C5HG
  commit_type: docs
  commit_scope: schedule
---

# PJR-VD9B ガイドと標準をカタログに載せ、track doc-grade-1216 の schedule で採点と手直しを進める

## 1. 概要

まとまりごとの todo に代えて、文書を 1 件ずつ採点・手直し・再採点できるようにする

## 2. 入力

- 2026-12-16、indie が schedule への組み直しと、採点・手直し・cli の手元の develop への取り込みまでを承認した。push とリリースは含まない
- 使い捨ての複製で、rulebook を not-needed にした guide と standard をカタログに載せ、計画を組めることを確かめた

## 3. 完了条件

- 成果物カタログ `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-framework-docs.yaml`（domain は `framework-docs`）に、cli の `docs/ja/specdojo/` の非推奨でない guide・standard・reference・philosophy を全部載せ、`catalog validate` が通る。`dct-index` に領域を宣言している。`rulebook` は `not-needed` とする。
- 完了条件（`done_criteria`）は、種類ごとの記述標準に沿うこと、実装とほかの正本に食い違わないこと、決まりの意味を変えないことを含む。
- 採点の記録がない文書を全部 grade している。standard と philosophy を先、guide と reference を後にする。
- schedule の track `doc-grade-1216` に、`pass` にならなかった文書と、`pass` でも major が残る文書だけを載せている。段は「指摘を直す（edit）」と「レビューと採点（review）」の 2 つとし、直す側と採点する側の agent を `phase_overrides` で別のモデルにしている。
- 直す段の指示に次がある: blocker と major はすべて直す。指摘は実装と正本に照らし、誤った指摘は直さず理由を書く。決まりの意味を変えないと解けない指摘は直さず「判断が要る指摘」に書く。分量を増やして解かない。ID・ファイル名・`status` と、ほかの文書の本文は変えない。
- 最初の 1 件を流し、採点の指摘が直す段の指示に入ることと、レビューの段で採点の記録が更新されることを確かめてから、残りを流す。
- 決まりの変更が要る指摘と、直しても `pass` にならない文書を 1 つの一覧にして、利用者に示している。
- 手直しは `feature/doc-grade-1216` へ統合し、確かめてから cli の develop へ取り込んでいる。

## 4. 作業内容

| No  | 作業                                        | 担当               | 状態 | メモ                                                                                             |
| --- | ------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------------------------ |
| 1   | カタログを作り、検査を通す                  | オーケストレーター | done | `dct-framework-docs.yaml` に 49 件                                                               |
| 2   | 記録のない文書を grade する                 | オーケストレーター | done | 49 件すべてに記録がある                                                                          |
| 3   | track の計画を作り、1 件で確かめる          | オーケストレーター | done | track `doc-grade-1216`                                                                           |
| 4   | 残りを流し、差分を読んで develop へ取り込む | オーケストレーター | done | 2 回目の手直し（PJR-4SRV・PJR-CT65・PJR-6A5C）も取り込んだ                                       |
| 5   | 判断が要る指摘を一覧にして示す              | オーケストレーター | done | 2026-12-18 に示した。判定に響く 2 件は分割した（PJR-3WRM・PJR-KXR4）。ほかは 0.19.0 では今のまま |

## 5. 対応結果

### 5.1. 採点の結果（2026-12-18 1:16 の時点）

- 対象の 49 件すべてに採点の記録がある。`pass` は 47 件で、major が残る `pass` はない。
- `needs-work` は `docs-structure-guide`（94 点）と `register-operation-guide`（90 点）の 2 件。どちらも残る major は、文書を分割するかという判断が要る指摘 1 件だけである。
- 手直しは cli の手元の develop（`d2eb6ab`）に入っている。push はしていない。

### 5.2. 判断が要る指摘: 判定に響くもの（2 件）

| 文書                       | 判断すること                                                                                  | 選択肢                                                                                                                                  |
| -------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `register-operation-guide` | 実行の見張りの 4 節（「止まった実行を見張る」から「判断が要る止まりの診断案」まで）を分けるか | A: 「実行の見張りガイド」に分ける。主題と読む場面が違う。参照 3 文書とカタログの更新が要る。B: 今のまま。`needs-work` が残る            |
| `docs-structure-guide`     | 複数リポジトリの統合・再開・`Refs:` の章を分けるか                                            | A: 「複数リポジトリの運用」のガイドに分ける。配置の説明と、統合・障害のときの手順は読む人と場面が違う。B: 今のまま。`needs-work` が残る |

### 5.3. 判断が要る指摘: 判定に響かないもの

分割・置き場:

- `docs-editing-guide` F004: サイトの構築と公開の章を分けるか。
- `kata-guide` F002: Slidev の説明を分けるか。
- `command-reference` F007: `tools/grade/run-per-document.sh` の節を、本体の開発者向けの文書へ移すか。
- `orchestrator-operation-guide` F006: 指示本文の同期の手順を、`sysd-orchestrator-agent-settings` の「保守」へ移すか。
- `docs-structure-guide` F008・F009・F011、`exec-config-guide` F005・F006、`exec-worktree-guide` F005、`plan-result-lifecycle-guide` F004・F005: 選択肢は PJR-CT65 と PJR-6A5C の result にある。

決まりの内容:

- 記述標準の見出し「適用範囲」を「目的・適用範囲」にするか。
- 運用ルールの確認の対象に、既存の standard を加えるか。
- 章の順序・番号・タイトルを固定とするか。
- rulebook と recipe の記述標準の「不要な章は省略可」を残すか。
- `document-metadata-standard` の「共通原則」の扱い。
- `schema-versioning-standard` の未決 3 点。
- track の設計ガイドの、21 文字を超える track id の扱い。
- `git-branching-standard` の「`main` の更新を定期的に」を、どの頻度・時点と定めるか。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
