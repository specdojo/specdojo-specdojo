---
specdojo:
  id: prj-0001:pjr-b2vz-sync-execution-guard-docs
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: ARC
  registered_at: "2026-12-29T04:00:23Z"
  completed_at: "2026-12-29T07:07:48Z"
  conclusion: 守りの要件・仕様・設計を実装に合わせ、例外 nfr-sec-ex-002 を閉じた。照合で見つかった、job の commit の前の確かめの抜けは PJR-XSE3 で直す。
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

| No  | 作業                   | 担当 | 状態 | メモ                                     |
| --- | ---------------------- | ---- | ---- | ---------------------------------------- |
| 1   | 要件・仕様・設計を直す | ARC  | done | 3 文書を直した。検査は親の検証で確かめる |

## 5. 対応結果

### 5.1. 実施内容

実装・テスト・ガイドを読んで照合し、`cli` の次の 3 文書を直した。実装と `status` は変えていない。

- 要件 `cli:docs/ja/product/060-non-functional-requirements/nfr-security-safety.md`
  - 例外 `nfr-sec-ex-002` を例外の表から外し、「解消した例外」の表に、解消した日（2026-12-29）と根拠（PJR-WNF1、PJR-KBH3）を残した。`nfr-sec-005` の「今は満たせていない」を消した
  - `nfr-sec-008` に「確認の回避」の読み方を書いた。codex の `approval_policy="never"` は、範囲を限る sandbox（`workspace-write` か `read-only`）と組み合わせたものを違反と数えない。sandbox の指定が無いもの、範囲を限らないものは違反と数える。PJR-HYGB のテストの判定と同じである。「適合は未確認」の記述は消した
  - `nfr-sec-017` に、result の無い停止の記録先を書いた。job の親は job の実行の記録と標準エラー、作業ツリーを探す時点の停止は標準エラーだけとした
- 仕様 `cli:docs/ja/product/010-business-specs/050-system-functions/sf-execution-guard.md`
  - in-place の `--register-commit` の commit の前の確かめ、機構名（`review-product-write`・`ready-promotion`）、`G-13` の時点と比べる相手、job の親と `G-14` の記録先、再開と受入観点（`V-06`・`V-09`〜`V-11`）を直した
  - `Q-01`・`Q-02` を決定済みの欠番にし、`Q-03` から決まった分を外した
- 設計 `cli:docs/ja/product/040-system-design/sysd-execution-security.md`
  - 対応表に、PJR-WNF1・PJR-Q8WC・PJR-HYGB のコードとテストを入れた。`nfr-sec-007`・`nfr-sec-008`・`nfr-sec-015`・`nfr-sec-017` は「あり」にした
  - 方針・責務・流れの図・守りごとの設計・検証観点を実装に合わせ、照合の章を「案」から「決定」と反映先に改めた。残る弱点は種類と対策だけにした

### 5.2. 残課題

- 照合で、PJR-KBH3 の決定に含まれていない範囲が見つかった。worktree で流す job の commit（`cli:src/exec/run/job.ts`）は、`G-11`〜`G-13` の commit の前の確かめを呼ばない。各試行の守り、統合の前の review、統合の直前の `G-13` は働く。`G-13` の分は exec設定ガイドに既に書かれている
  - このため、設計の対応表で `nfr-sec-005`・`nfr-sec-010`・`nfr-sec-013` を「一部」とした。文書では経路の名前を挙げず、種類だけを書いた
  - _ASSUMPTION_: 例外 `nfr-sec-ex-002` は、理由だった比べ直しの未実装が解消し、閉じる決定もあるため閉じた
  - 次の作業: `PO` と ARC が、実装で広げるか、要件の範囲を直すか、別の例外にするかを決める（仕様の `Q-05`、設計の「未決事項」）。直すなら別の項目を起票する。設計を文書サイトへ送るかも、この決定と合わせて判断する

## 6. 関連ドキュメント

- [[prj-0001:pjr-kbh3-execution-guard-gaps-decision|PJR-KBH3]]（決定。派生元）
- [[prj-0001:pjr-wnf1-recheck-git-config-before-commit|PJR-WNF1]]・[[prj-0001:pjr-q8wc-fill-execution-guard-gaps|PJR-Q8WC]]・[[prj-0001:pjr-hygb-execution-guard-requirement-tests|PJR-HYGB]]（反映した実装とテスト）
- [[nfr-security-safety|機密性・安全性要件]]・[[sf-execution-guard|システム化機能（実行の守り）]]・[[sysd-execution-security|実行の守りの設計]]（直した文書）
