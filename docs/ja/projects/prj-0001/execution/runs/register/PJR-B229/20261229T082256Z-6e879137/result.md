---
specdojo:
  id: prj-0001:xer-pjr-b229-20261229t082256z-6e879137
  type: exec-result
  task_id: PJR-B229
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-B229/20261229T082256Z-6e879137/plan.md
  started_at: "2026-12-29T08:23:08.167Z"
  completed_at: "2026-12-29T08:49:21.281Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 親検証の入口の先頭に、run が加えた・変えたテストの側のコードの検査を入れた（`cli:src/exec/test-code-scan.ts`・`cli:src/exec/test-code-scan-gate.ts`）。外部への通信、ホームの下と認証情報の読み取り、外へ送れるコマンドの起動を見つけると、親検証を 1 本も流さずに `test-code-scan` の失敗として止まり、行と理由を示す。人は `exec-defaults.yaml` の `pipeline.test_code_scan.approvals`（`path`・`sha256`・`reason`・`approved_by`）で通せ、通した記録が evidence に残る。テスト 2 本と fixture、schema、ガイド（日英）、個票を更新した。今の `cli:tests/`（718 ファイルと vitest の設定 5 件）への誤検知は、同じ正規表現の `grep -P` で 2 件（パスの比較だけの `homedir()`）。executor は `node`・`npx tsx` を起動できず、検査の本体と新しいテストは実行していない。全件のテスト・typecheck・lint は親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/specdojo/schemas/v1/exec-defaults.schema.yaml`: 変更
- `cli:src/exec/agent-config.ts`: 変更
- `cli:src/exec/parent-validation.ts`: 変更
- `cli:src/exec/run/agent.ts`: 変更
- `cli:src/exec/test-code-scan-gate.ts`: 追加
- `cli:src/exec/test-code-scan.ts`: 追加
- `cli:tests/fixtures/test-code-scan/clean-lines.txt`: 追加
- `cli:tests/fixtures/test-code-scan/flagged-lines.txt`: 追加
- `cli:tests/fixtures/test-code-scan/named-import.txt`: 追加
- `cli:tests/src/exec/test-code-scan-gate.test.ts`: 追加
- `cli:tests/src/exec/test-code-scan.test.ts`: 追加

## 3. 申し送り

- 人に残る確かめ: 検査の本体を `cli:tests/` の全件に流した件数。executor の許可では `node`・`npx tsx` を起動できず、本体と同じ正規表現を `grep -P` で当てて数えた（検出 2 件）。本体は行頭のコメントと `/* */` の中を読み飛ばすため、件数は `grep -P` の値以下になる見込み。人か orchestrator が全件に流して 2 件と一致するかを確かめる。
- 誤検知の結果: 最終の規則で 2 件。`cli:tests/src/shared/record-paths.test.ts:143` と `cli:tests/src/shared/local-state.test.ts:43` の `homedir()`（読み書きせずパスの文字列の比較だけに使う）。形では見分けられないため規則に残した。該当のファイルを変えた run だけが止まり、承認で通せる。外した・絞った規則と件数は個票の対応結果の表にある。
- `_ASSUMPTION_:` 入れる版は 0.23.0 とした。誤検知は 718 ファイル中 2 ファイルで、該当のファイルを変えたときだけ止まるため。判断は利用者に残る。
- CHANGELOG に書く事項（個票の対応結果にも記載）: Added: 親検証の前に、run が加えた・変えたテストの側のコードを検査し、外部への通信・ホームの下と認証情報の読み取り・外へ送れるコマンドの起動を見つけると、親検証を実行せずに止まり `test-code-scan` の検証として記録する。Added: `exec-defaults.yaml` の `pipeline.test_code_scan`（`approvals` で人が通す、`enabled: false` で止める）。Changed: 既定で検査が有効になり、テストが外部への通信などを行うリポジトリでは、該当のテストを変えた run が止まる。
- 防げないもの（ガイドと個票に記載）: executor が作業中に sandbox の中でテストを流す場合、書き方を変えて検査を避ける場合、テストが呼ぶ `src/` などの製品のコードや変えていない補助のコードを通した処理、bare repository への push と見分けられない Git の remote への送信。隔離しての実行の設計（PJR-MTKX）で扱う。
- `nfr-security-safety` の例外 `nfr-sec-ex-001` は、この検査を代替統制の「予定」に挙げている。承認済みの例外の文のため変えていない。入れる版が決まったら「今」へ移す案を検討する。
- `approved_by` が名簿の人であることは確かめていない。agent が許可を書けないことは、`.specdojo/` の保護と、runner が agent の起動の前に読んだ設定を使うことに頼る。名簿との照合を足すかは別に判断する。
- 親検証と重なる `npx eslint` を、新しい 4 ファイルに限って 1 回流した（出力なし）。project の作業ディレクトリから起動したため、実際に検査されたかは確定できない。正は親の検証の `cli:lint-ts` とする。
- `cli/tmp/scan-all-tests.ts` は使わなかった計測用の一時ファイルで、削除の権限が無いため空にして残した。`tmp/` は ignore 済みで commit されない。消してよい。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-B229` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                             | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | --------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-B229` | `cli`      | `feature/next-0230` | `feature/pre-validation-test-code-scan` | merged    | not applicable | `3d95f349a26df92013ab9527332e5410fa29e396` | 2026-12-29T08:49:49.606Z |
| `prj-0001:PJR-B229` | `vscode`   | `develop`           | `feature/pre-validation-test-code-scan` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T08:49:49.606Z |

<!-- markdownlint-enable MD013 -->
