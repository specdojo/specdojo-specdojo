---
specdojo:
  id: prj-0001:xer-pjr-47v3-20261222t024636z-7529b46c
  type: exec-result
  task_id: PJR-47V3
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-47V3/20261222T024636Z-7529b46c/plan.md
  started_at: "2026-12-22T02:46:46.290Z"
  completed_at: "2026-12-22T02:50:15.152Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- tsd-ollama-opencode と tsd-omlx-opencode から、秘密の検査に当たるダミーの値の書き方をなくし、値の意味を本文で説明した。検査の決まりと opencode.json は変えていない。検査スクリプト本体は承認が必要で実行できず、同等の正規表現の照合で該当なしを確かめた。

## 2. 変更ファイル

- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-ollama-opencode.md`: 変更
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-omlx-opencode.md`: 変更

## 3. 申し送り

- 完了条件はダミーの値を SDK の必須の項目を満たすものとするが、公開元の @ai-sdk/openai-compatible のソース（main、2026-12-22）では API key の項目は省略できる。本文は「項目を埋めるためのダミー」とし、省略できることを併記した。導入済みの opencode で省略して動くかは確かめていない。
- oMLX は API key ありで動かす構成でダミーの値を使わないため、ダミーの説明は Ollama についてだけ書いた。
- 環境変数の参照やプレースホルダも検査に当たるため、設定例から値の行を省いた。検査の決まりの変更は要らないと判断した。
- tools/specdojo-evidence-scan.mjs を、変更した 2 文書を引数にして実行し、該当 0 件を確かめる。
- 同じ形のダミーの値が cli:templates/opencode/README.md に残る。範囲の外のため変えていない。この文書を採点すると同じ理由で止まりうる。
- CHANGELOG に書く事項: Ollama と oMLX の opencode 接続定義で、認証情報の形をしたダミーの値を設定例から外し、値の意味を本文で説明しました（PJR-47V3）。
- 照合に使った作業用ファイル tmp/scan-47v3/cases.txt は、削除に承認が必要で残っている。tmp/ 配下のため commit の対象外。
- 適用外の検証: `npm run validate:history-links`（個票のある project リポジトリの package.json に validate:history-links script がない）
- 人の確認が必要: `node tools/specdojo-evidence-scan.mjs ../cli/docs/ja/product/030-architecture/020-infrastructure/tsd-ollama-opencode.md ../cli/docs/ja/product/030-architecture/020-infrastructure/tsd-omlx-opencode.md`（実行に承認が必要で、executor の環境では実行できなかった。該当する 3 規則と同等の正規表現を grep で照合し、2 文書に該当がないことは確認済み）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-47V3` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                       | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-47V3` | `cli`      | `feature/prj-0001/opencode-dummy-apikey` | `exec/prj-0001-PJR-47V3` | merged    | not applicable | `307bab810414e5003aad3c27f5f4bcbc23443914` | 2026-12-22T02:50:55.214Z |
| `prj-0001:PJR-47V3` | `vscode`   | `develop`                                | `exec/prj-0001-PJR-47V3` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T02:50:55.214Z |

<!-- markdownlint-enable MD013 -->
