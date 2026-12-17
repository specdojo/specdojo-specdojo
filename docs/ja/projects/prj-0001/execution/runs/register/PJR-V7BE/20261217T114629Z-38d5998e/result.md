---
specdojo:
  id: prj-0001:xer-pjr-v7be-20261217t114629z-38d5998e
  type: exec-result
  task_id: PJR-V7BE
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-V7BE/20261217T114629Z-38d5998e/plan.md
  started_at: "2026-12-17T11:46:45.876Z"
  completed_at: "2026-12-17T11:52:04.750Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `cli:README.md` と `cli:README.ja.md` を、概要・できること・使い始める・詳しい文書・ライセンスとフィードバックの同じ構成で各 98 行に書き直した。始め方は specdojo.org と Quick Start の題材（`landing-page` に FAQ を加える）にそろえ、`git init -b develop` と初期設定の commit を入れた。テンプレートリポジトリの章と v0.3.0 移行ガイドの案内は外した。個票の作業内容・対応結果も更新した。手順の通しの試しと残りのリンクの確認は済んでいない。

## 2. 変更ファイル

- `cli:README.ja.md`: 変更
- `cli:README.md`: 変更

## 3. 申し送り

- 始め方の手順を通しで流す確認は、executor の権限で承認が要り実行できなかった。次のアクション: オーケストレーターが一時ディレクトリで `init` から `register close` までを流して確かめる。
- リンク先は、英語版の Quick Start とシビックテック入門ガイド、日本語版の CLI コマンドリファレンス、specdojo.org、文書サイトの英語版の入口だけ開けることを確かめた。次のアクション: 残りのリンクはオーケストレーターが確かめる。
- 確認用に作った `tmp/readme-smoke.sh` が project の worktree に残っている。削除も承認が要り消せなかった。commit の対象外だが、不要なら消す。
- README から外し、正本の文書に見当たらない説明: (1) 型が `package-lock.json` で SpecDojo と同じ版に固定されること、(2) 利用リポジトリでのオーケストレーターの設定の配置先のうち claude と opencode の分、(3) `@specdojo/docs-lint` は必須ではないという明記。次のアクション: オーケストレーターが正本の文書へ足すかを決める。
- 始め方の順番は完了条件と specdojo.org に合わせ、起票してから `repos` をつなぐ形にした。Quick Start は逆の順である。`integration_branch` の例は specdojo.org と同じ `main` とし、Git flow なら `develop` と添えた。
- CHANGELOG に書く事項（`[Unreleased]` の変更）: `README.md` と `README.ja.md` を、概要・始め方・詳しい文書への入口に絞って書き直しました。始め方を specdojo.org と Quick Start ガイドの題材（`landing-page` に FAQ を加える）にそろえ、初期設定の commit の手順を足しました。テンプレートリポジトリとしての導入と v0.3.0 移行ガイドの案内は外しました（PJR-V7BE）。
- specdojo.org の表示が今の CLI と食い違う（2026-12-17 に確認）。Node.js の要件が 22.13 以上、antigravity の起動が `orch:flash`、`git init` に `-b develop` が無い。この項目の対象外のため直していない。次のアクション: オーケストレーターが別の項目で扱うかを決める。
- 分野の日本語名を完了条件に従い「継続的仕様工学（Continuous Specification Engineering; CSpE）」としたが、正本の「SpecDojo の考え方」は初出を「Continuous Specification Engineering（CSpE）」と定めている。次のアクション: 正本を新しい名前に合わせるかを利用者に確かめる。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` script がない。個票には Markdown リンクを書いていない）
- 人の確認が必要: `bash tmp/readme-smoke.sh`（README の手順（`init`、初期 commit、`register add --commit`、`repos` の追加、`exec run --worktree` の dry-run、`register close`）を一時ディレクトリで通す確認。executor の権限では承認が要り実行できなかった）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-V7BE` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-V7BE` | `cli`      | `feature/prj-0001/readme-refresh` | `exec/prj-0001-PJR-V7BE` | merged    | not applicable | `676c5374f63b19d2585dabb88d8fa155941803c2` | 2026-12-17T11:52:38.437Z |
| `prj-0001:PJR-V7BE` | `vscode`   | `develop`                         | `exec/prj-0001-PJR-V7BE` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T11:52:38.437Z |

<!-- markdownlint-enable MD013 -->
