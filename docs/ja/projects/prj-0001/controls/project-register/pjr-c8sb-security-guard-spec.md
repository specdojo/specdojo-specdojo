---
specdojo:
  id: prj-0001:pjr-c8sb-security-guard-spec
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-29T00:08:29Z"
  due_on: "2027-01-12"
  completed_at: "2026-12-29T01:09:37Z"
  conclusion: 実行の守りの仕様（G-01〜G-14）を作り、0.23.0 のブランチへ取り込んだ。実装と食い違う 6 点は設計（PJR-7QG0）で照合する。
  derived_from:
    - PJR-K34B
  depends_on:
    - PJR-G5KM
---

# PJR-C8SB agent の実行の守りの仕様を sf-execution-guard に書く

## 1. 概要

いつ何を確かめ、何が起きたら止め、どう表示して再開できるかを、外から見える振る舞いとして定める

## 2. 入力

- 要件は `nfr-security-safety`。カタログの項目は `dct-system-functions` の `sf-execution-guard`
- 今の振る舞いは `exec-config-guide` の守りの章と実装。既存の `sf-task-execution` と責務を分け、重ねて書かない

## 3. 完了条件

- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-execution-guard.md` があり、`sf-rulebook` に合う。`sf-index` に機能の行がある
- 確かめる時点・対象・止まる条件・表示・終了コード・再開の仕方が、守りごとに分かり、要件 ID と対応する
- 実装と食い違う点は、仕様を実装に合わせて書き換えずに、対応結果に挙げる
- 検査は親の検証で確かめる

## 4. 作業内容

| No  | 作業                     | 担当 | 状態 | メモ                                                                                     |
| --- | ------------------------ | ---- | ---- | ---------------------------------------------------------------------------------------- |
| 1   | 仕様を書き、実装と照らす | ARC  | done | 仕様を新しく書き、`cli:src/exec/` の守りの呼び出しと照らした。食い違いは対応結果に挙げた |

## 5. 対応結果

### 5.1. 実施内容

- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-execution-guard.md` を新しく書いた。守りを `G-01`〜`G-14` として、確かめる時点・対象・止まる条件・要件 ID を「守りの一覧」に、機構名・標準エラー・申し送り・終了コードを「止めたときの表示と記録」に、Git を流さない範囲と再開の条件を続く節に定めた。`nfr-sec-001`〜`nfr-sec-018` のうち本機能が担わない要件（`nfr-sec-004`・`nfr-sec-008`・`nfr-sec-014`〜`nfr-sec-016`）は、担う先を表にした。
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-index.md` に機能 `SF-EXEC-03`（実行の守り）の行を、機能一覧とテスト対象の表に足し、機能の数（14 → 15）と注記を合わせた。
- 責務の重なりを除くため、`cli:docs/ja/product/010-business-specs/050-system-functions/sf-task-execution.md` の「権限・保護・耐障害性」の保護の記述を、新しい仕様への参照に置き換えた。段の進行と再開の仕組みは `sf-task-execution`、止める条件と止めたときに残す内容は `sf-execution-guard` とした。
- `cli:docs/ja/product/060-non-functional-requirements/nfr-security-safety.md` の「関連ドキュメント導線」の `sf-execution-guard`（未作成）を、リンクへ替えた。
- 止める変化と止めない変化の細目、保護対象の一覧、復旧の手順は、`exec-config-guide` と `exec-operation-guide` を正本として参照し、仕様へ写していない。

### 5.2. 実装と食い違う点

仕様は要件（`nfr-security-safety`）に合わせて書き、実装に合わせて弱めていない。照らした実装は `cli` の 0.22.4 の作業ツリーである。

| No  | 仕様（守り・要件）                                                                      | 今の実装                                                                                                                                                                 | 根拠                                                                   |
| --- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| 1   | `G-13`: commit と統合の直前に Git の設定を比べ直して止まる（`nfr-sec-005`）             | 比べ直しが無い。比較は agent の終了の時だけである。既知の例外 `nfr-sec-ex-002` で、実装は PJR-WNF1                                                                       | `cli:src/exec/worktree-ops-commit.ts` に該当の確かめが無い             |
| 2   | `G-11`: 止めた機構・対象・理由を標準エラーに示す（`nfr-sec-017`）                       | `commit-scope: integration blocked` の行と対象のパスは標準出力へ出る。申し送りと `integrate.log` には残る。標準エラーに機構名が出るかは確かめていない                    | `cli:src/exec/worktree-ops-commit.ts` の `assertCommitScope`           |
| 3   | `G-12`: `ready` への昇格で止めたとき、昇格したパスを申し送りに残す（`nfr-sec-017`）     | 例外を投げるだけで、申し送りへの自動の記録（`recordProtectionHandoff`）を呼ばない。理由は統合の失敗の理由として result の block の理由と登録簿の結論に入る。機構名も無い | `cli:src/exec/worktree-ops-commit.ts` の `assertNoAgentReadyPromotion` |
| 4   | `G-07`: review の段が product を変えて止めたとき、対象を申し送りに残す（`nfr-sec-017`） | 標準エラーに `blocked:` の行を出すだけで、申し送りへの自動の記録を呼ばない。機構名も無い                                                                                 | `cli:src/exec/run/agent.ts` の `readOnlyViolations` の分岐             |
| 5   | `G-04`・`G-05`: worktree で流す job の親のプロセスが止めたときも、申し送りに残す        | 親のプロセスは例外を投げて標準エラーに示すだけである。子のプロセスの記録は残る                                                                                           | `cli:src/exec/run/job.ts`                                              |
| 6   | `G-14`: result を書く実行の中で止まったときは、申し送りに残す                           | `worktree-git-pointer:` の例外を投げる。申し送りへ残る経路があるかは確かめていない                                                                                       | `cli:src/exec/worktree.ts`                                             |

- 食い違いではないが、照らして分かった点: in-place の実行には worktree の commit が無く、`G-10`〜`G-12` に当たる確かめをどこで行うかを追えなかった。仕様の「未決事項」の `Q-02` に置いた。
- 食い違いではないが、文書どうしの差: 直す前の `sf-task-execution` は保護違反を「即時停止」と書いていた。実装と `exec-config-guide` は agent の終了の後の比較で止めるため、参照に置き換えるときに「後の段へ進まずに止まる」とした。

### 5.3. 残課題

- 上の表の 2〜6 は、実装を直すか、要件 `nfr-sec-017` の範囲を決め直すかの判断が要る。設計（`sysd-execution-security`、PJR-7QG0）での照合に渡す。本タスクでは起票していない。
- 仕様の「未決事項」の `Q-01`〜`Q-04`（`G-13` の未実装、in-place の commit の前の守り、上流の仕様との未照合、要件ごとの合否）は、設計と受入条件で扱う。
- `sf-index` の `SF-EXEC-03` の BPS の対応は、例外フロー（`bps-task-edit` の `E-01`、`bps-task-judgment-integration` の `E-02`）だけを確かめた。実行受入のステップとの対応は未照合である。
- 検査（lint・テスト）は親の検証で確かめる。executor は Prettier の整形と、履歴リンク・カタログの検査だけを流した。

## 6. 関連ドキュメント

- [[sf-execution-guard|システム化機能（実行の守り）]]: 本タスクの成果物
- [[sf-index|システム化機能一覧]]: 機能 `SF-EXEC-03` の行
- [[sf-task-execution|システム化機能（タスク実行）]]: 責務を分けた相手
- [[nfr-security-safety|機密性・安全性要件]]: 上位の要件
- [[specdojo:exec-config-guide|exec設定ガイド]]: 今の振る舞いの正本
- [[specdojo:exec-operation-guide|exec運用ガイド]]: 止まった後の復旧の手順
- [[prj-0001:pjr-k34b-agent-guard-responsibility-and-criteria|PJR-K34B]]: 受け持ちの分担と守りの種類の決定
- [[prj-0001:pjr-7qg0-security-guard-design|PJR-7QG0]]: 設計での照合の先
