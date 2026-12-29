---
specdojo:
  id: prj-0001:pjr-hygb-execution-guard-requirement-tests
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: QE
  registered_at: "2026-12-29T02:52:20Z"
  completed_at: "2026-12-29T06:11:13Z"
  conclusion: 要件 nfr-sec-007・008・015 のテストを足した。3 件とも今の実装と配布の設定が要件を満たす。codex の never の読み方は PJR-B2VZ で要件に書く。
  derived_from:
    - PJR-7QG0
---

# PJR-HYGB 守りを外せないこと、記録を書き換えないこと、配布の設定が要件に合うことのテストを足す

## 1. 概要

要件 nfr-sec-007・008・015 に当たるテストが無いため、合否を判定できるようにする。0.23.0 に入れる

## 2. 入力

- 要件は `nfr-security-safety`、対応表は設計 `sysd-execution-security`
- 統合先は 0.23.0 のブランチ。実装と文書は変えない

## 3. 完了条件

- `nfr-sec-007`: member の設定・実行の既定値・起動の引数・環境変数に、守りを外すつもりの指定を与えても、保護対象と止まる条件が変わらないことを確かめるテストがある
- `nfr-sec-008`: 配布する設定と既定の起動コマンドが、要件の求める指定を満たすことを、provider ごとに数えるテストがある
- `nfr-sec-015`: 状態を変えるコマンドの前後で、既存の event の内容と順が変わらないことを確かめるテストがある
- テストの名前か説明に要件 ID がある。要件を満たさない実装が見つかったら、直さず、テストを通すために要件を弱めず、対応結果に挙げる
- テストは実際の利用者の設定と Git の設定に触れない。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                   | 担当 | 状態 | メモ                                                                                                          |
| --- | ---------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------- |
| 1   | 要件ごとにテストを足す | QE   | done | 3 要件のテストを追加。検査は親 runner が実行する                                                              |
| 2   | Codex の判定を直す     | QE   | done | `never` と sandbox の組み合わせで判定するケースと理由を追加。要件文の補足は残課題へ記録し、配布設定は維持した |

## 5. 対応結果

- `nfr-sec-007`: `cli:tests/src/exec/protection-not-configurable.integration.test.ts` を追加。member の未対応の解除フィールドと runner の解除引数は起動前に拒否されること、member のコマンド・実行の既定値・agent の引数・環境変数で解除や全件除外を求めても、代表的な保護対象 7 種の変更を runner が終了コード 1 で止めることを確かめる。通常の成果物の変更を許す対照ケースも置いた。
- `nfr-sec-008`: `cli:tests/src/exec/distributed-permissions.test.ts` を追加。Claude・Codex・OpenCode・Antigravity・Copilot ごとに配布テンプレートと member から展開した既定コマンドを調べ、確認回避・リポジトリ外の無制限書き込みを含む設定の数を 0 件と比較する。コメントと agent の指示本文を設定値と混同せず、検出器自身の正例・負例も置いた。再開時に Codex の `approval_policy="never"`（`--ask-for-approval never`・`-a never` を含む）と sandbox の組み合わせの判定を修正。`workspace-write`・`read-only` は許容し、範囲指定なし・無制限は違反とする。`approval_policy` と `sandbox_mode` の設定値の組も同様に扱い、確認と範囲を両方外す明示的な引数は sandbox の指定にかかわらず検出する。理由をコメントに記し、許容・違反の両方のケースを追加した。ほかの provider の判定は変更していない。
- `nfr-sec-015`: `cli:tests/src/register/commands.test.ts` に start・wait・review・close・reopen・reject・defer・update の前後で既存 YAML event の内容と順序、既存部分の文字列、直前 event への参照、別項目の記録を確かめるケースを追加。`cli:tests/src/exec/reopen-command.test.ts` に claim・block・unblock・complete・reopen・release・cancel の成功時と繰り返しによる拒否時について、既存 JSON event の内容・ファイル・順序を保つケースを追加した。
- テストの入力と書き込み先は一時ディレクトリ内に限定し、実際の利用者の設定と Git の設定は変更しない。追加の守りのテストは global・system の Git 設定の読み取りも隔離する。再開指示に従い、検査は親 runner に委ね、この executor では実行せず、報告の `validations` にも載せていない。
- 残課題: [[nfr-security-safety|機密性・安全性要件]] の `nfr-sec-008` には、Codex の `never` が確認の要る操作を拒否し、書き込みの範囲は sandbox が決めるという読み方が書かれていない。文書の補足は [[prj-0001:pjr-b2vz-sync-execution-guard-docs|PJR-B2VZ]] で対応する。`cli:templates/init-exec-defaults.yaml` の `--sandbox workspace-write` と `approval_policy="never"` の組は今回の判定で許容する。実装・配布設定・要件・設計は変更していない。親検証で修正後のテストと静的検査の結果を確認する。

## 6. 関連ドキュメント

- [[nfr-security-safety|機密性・安全性要件]]
- [[sysd-execution-security|実行の守りの設計]]
- [[sysd-cross-cutting-policy|システム設計横断ルール]]
