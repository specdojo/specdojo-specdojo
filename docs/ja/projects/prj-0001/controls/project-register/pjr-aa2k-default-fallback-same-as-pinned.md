---
specdojo:
  id: prj-0001:pjr-aa2k-default-fallback-same-as-pinned
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-29T17:30:00Z"
  completed_at: "2026-12-29T18:15:54Z"
  conclusion: 代わりの agent の既定値がいま使う agent と同じときは、1 行の案内を出して代わりなしで進める。明示した指定の誤りは、指示の文を足す前に止まる
---

# PJR-AA2K 代わりの実行役の既定値が、いま使う実行役と同じだと、再開が始まらない

## 1. 概要

exec run の再開で、設定の代わりの実行役（`fallback_executor_by`）が記録された実行役と同じとき、エラーで止まる。既定値が同じだけのときは、代わりなしで進める。

## 2. 入力

- 2026-12-30 に prj-0003 の PJR-5J9K で起きた。最初は `--executor-by opus-executor --fallback-executor-by sol-executor` で流し、`--resume --resume-from executor` で再開すると「Fallback executor must differ from the pinned agent」で止まった。再開は代わりの指定を引き継がず、設定の既定値 opus-executor を使ったためである。
- 止まる前に `--resume-note` の文が plan へ書き足されていた。直して再開すると、同じ文が 2 度入る。
- 該当の判定は `cli:src/exec/run/shared.ts` の `resolvePinnedRateLimitRunOptions` にある。

## 3. 完了条件

- 代わりの実行役・報告役が設定の既定値から来ていて、いま使う agent と同じときは、エラーにせず、代わりなしとして進める。そのことが 1 行で分かる。
- `--fallback-executor-by`・`--fallback-reporter-by` で明示した名前が同じときは、今までどおりエラーにする。
- この種の指定の誤りで再開が止まるときは、`--resume-note` の文を plan へ書き足す前に止まる。難しければ、同じ文を 2 度足さない。
- 上の 3 点のテストがある。関係するガイドかコマンドの説明が今の動きと違えば直す。英語版がある文書は両方を直す。
- 変更履歴は書かず、「CHANGELOG に書く事項」に区分と文案を書く。検査とテストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業             | 担当 | 状態 | メモ                                                                                                                                                                      |
| --- | ---------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 直してテストする | DEV  | done | 設定由来と明示指定を区別し、再開の追記前に検査する。失敗した3件の成果物準備を修正し、対象テストを試行したが sandbox の Git 起動拒否で停止した。合否は親の検証で確認する。 |
| 2   | 差分を確かめる   | PM   | done | executor が実装・テスト・日英の説明の差分を確認した。                                                                                                                     |

## 5. 対応結果

### 実施内容

- `cli:src/exec/run/shared.ts` で、設定由来の fallback が alias の解決後にその段の agent と同じなら、1 行の案内を出して fallback なしで進める。`fallback` は `stop` にし、`stop`・`wait` と待機上限は維持する。CLI の明示指定は従来どおりエラーにする。
- `cli:src/exec/run/register-core.ts` で難易度別設定から来た fallback の由来を保持する。全体設定・provider 別設定・難易度別設定のいずれでも、既定値の一致として扱う。
- `cli:src/exec/run/register-resume.ts` で executor・reporter の fallback の検査を、再開の開始と `--resume-note` の追記より前へ移した。
- `cli:tests/src/exec/run/pinned-rate-limit.test.ts` に両方の段の設定由来・明示指定・alias・異なる代替・不明な名前のテストを追加した。`cli:tests/src/exec/register-resume-from-integration.integration.test.ts` に記録済み agent での再開と、同一 agent・不明な名前・役割違いで plan と state を変えず、再試行時の追記が 1 回になるテストを追加した。既存の起動前の拒否テストは CLI の明示指定に合わせた。
- exec 設定ガイドと exec コマンドリファレンスを日英とも更新した。
- 親の結合テストで失敗した3件について、既存の成功テストの成果物準備を共通関数にし、再開時に `docs/pipeline-artifact.md` を書き換えるようにした。統合先の修正を取り込んだ後の成果物と統合成功を検査する。

### 検証

- Prettier の整形と差分の空白検査を通過した。`npx specdojo catalog validate --project prj-0001` は終了コード 0。変更対象外のカタログ参照文書について、文書が見つからず `based_on` を検証できない警告が出た。
- 型検査・lint・単体テスト・結合テスト・文書テスト・schema 検査は、指定された親 runner の検証で確かめる。
- 再開時に `cli` で `npx vitest run --config vitest.integration.config.ts tests/src/exec/register-resume-from-integration.integration.test.ts` を実行した。8件とも fixture の Git 起動が `spawnSync git EPERM` で拒否され、テスト本体へ進めなかった。対象3件の修正後の合否は、sandbox 外で動く親 runner の `cli:test-integration` で確認する。

### CHANGELOG に書く事項

- 区分: `Fixed`
- 文案: exec の設定済み fallback が使用する agent と同じ場合は、案内を出して fallback なしで進める。CLI で同じ agent を明示した場合は引き続き拒否し、再開時の fallback 指定エラーでは `--resume-note` を plan に追記しない。
- CHANGELOG 自体は変更していない。

### 残課題

- 親 runner の `cli:test-integration` で、成果物準備を直した3件を含むテストの合否を確認する。sandbox では Git 起動拒否により確認できなかった。

## 6. 関連ドキュメント

- [[sysd-agent-settings|エージェント実行・共通設計]]
- [[specdojo:exec-config-guide|exec設定ガイド]]
- [[specdojo:command-reference-exec|CLIコマンドリファレンス（exec）]]
