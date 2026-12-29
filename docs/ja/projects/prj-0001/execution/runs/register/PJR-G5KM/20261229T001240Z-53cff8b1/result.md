---
specdojo:
  id: prj-0001:xer-pjr-g5km-20261229t001240z-53cff8b1
  type: exec-result
  task_id: PJR-G5KM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-G5KM/20261229T001240Z-53cff8b1/plan.md
  started_at: "2026-12-29T00:12:49.617Z"
  completed_at: "2026-12-29T00:21:34.529Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- specdojo-cli に nfr-index と nfr-security-safety を新規作成し（どちらも draft）、個票の作業内容・対応結果・関連ドキュメントを更新した。保護された設定と CHANGELOG.md は変えていない。個票の完了条件に従い検査は流さず、3 ファイルを Prettier で整形しただけである。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-index.md`: 追加
- `cli:docs/ja/product/060-non-functional-requirements/nfr-security-safety.md`: 追加

## 3. 申し送り

- 満たせていない要件は `nfr-security-safety` の「例外運用」に 3 件ある。`nfr-sec-ex-001`（`nfr-sec-004`: 親検証が agent の書いたテストとコードを sandbox の外で実行する。予定の対応は PJR-JGP0・PJR-B229・PJR-MTKX）、`nfr-sec-ex-002`（`nfr-sec-005`: commit と統合の直前の Git 設定の比べ直しが未実装。対応は PJR-WNF1、0.23.0）、`nfr-sec-ex-003`（`nfr-sec-001`・`nfr-sec-002`・`nfr-sec-006`・`nfr-sec-009`・`nfr-sec-012`: agent が runner と同じ権限でコードを実行できる環境では、起動前後の比較を回り込める変更が残る）。どれも期限か承認者が `_UNDECIDED_` で、例外としては未承認である。
- 利用者に決めてもらうこと 1: 例外 3 件の承認者と期限。とくに `nfr-sec-ex-003` を、受け持ちの外として期限を置かないか、隔離しての実行の採否に合わせるか。
- 利用者に決めてもらうこと 2: `nfr-sec-004` の「確かめ」を、機械の検査（PJR-B229）だけで満たしたとみなすか、隔離しての実行まで求めるか。
- 利用者に決めてもらうこと 3: `nfr-sec-008`（配布する無人実行の設定は、確認の回避と範囲を限らない書き込みを与えない）を要件に残すか。守りの 4 種類そのものではなく、種類 B を支える既定値として入れた。横断ルールで `scp-SEC-001` の実装状況が不明のため、適合は未確認と書いた。
- 利用者に決めてもらうこと 4: 適用規制を「なし」とした前提と、SpecDojo は利用者のログインを持たないため認証の要件を置かないとした前提（どちらも `_ASSUMPTION_`）でよいか。
- `_ASSUMPTION_:` 例外に挙げた 3 件のほかの要件が今の実装で満たせているかは判定していない。ガイドと横断ルールの記述に依り、ソースとテストは読んでいない。照合は設計（PJR-7QG0）と受入条件（PJR-0PN1）で行う。
- `cbt-contracts`・`sac-security-safety`・`sf-execution-guard`・`sysd-execution-security`・`opd-access-management`・`opr-incident-response` は未作成のため、2 つの文書ではバッククォートの仮置きにした。できたら wikilink に替える。
- `nfr-index` の 7 カテゴリ（機密性・安全性のほか）の目的と代表指標は、`dct-non-functional-requirements` の概要の写しで、確定したものではないと本文に書いた。分冊を書くときに見直す。
- `based_on` は 2 つの文書とも書いていない。カタログの `depends_on` にある `prj-comparison-of-alternatives` はセキュリティの要件の根拠にならないためで、根拠の決定（PJR-K34B）は本文と導線で示した。
- 横断ルール `sysd-cross-cutting-policy` の導線の表は `nfr-index` を「未作成」と書いたままである。同書は `ready` で本項目の対象の外のため変えていない。別の項目で直す。
- 脅威の ID（T-01〜T-13）は rulebook に決まりがなく、設計の文書が対応を取れるように `nfr-security-safety` の中で付けた。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-G5KM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                          | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-G5KM` | `cli`      | `feature/next-0230` | `feature/security-requirements-docs` | merged    | not applicable | `9f45fee3e2ececbf439b298933ad06fdcb2ab4b0` | 2026-12-29T00:22:01.390Z |
| `prj-0001:PJR-G5KM` | `vscode`   | `develop`           | `feature/security-requirements-docs` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T00:22:01.390Z |

<!-- markdownlint-enable MD013 -->
