---
specdojo:
  id: prj-0001:xer-pjr-n6q2-20261225t155815z-7afe5629
  type: exec-result
  task_id: PJR-N6Q2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-N6Q2/20261225T155815Z-7afe5629/plan.md
  started_at: "2026-12-25T15:58:32.237Z"
  completed_at: "2026-12-25T16:11:24.849Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- PJR-N6Q2 の個票の対応結果に、specdojo 0.21.0 のリリースレビュー（総合評価から確かめていないこと、起票の候補 12 件まで）を書いた。コード・設定・CHANGELOG.md は変えていない。cli の Git の履歴と gh は権限上使えず、commit の総数・タグ・Actions の結果・テストの件数は数え直していない（個票の「確かめていないこと」に記載）。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 再現は未実施（翻訳の鮮度）: cli のリポジトリで `npx tsx src/specdojo.ts index stale-translations --strict` を流す。期待する結果は、古い翻訳が 0 件で終了コード 0。0 でなければ、件数が「英語の道筋が自動の検査に入っていない」という課題の重さの根拠になる。
- 再現は未実施（missing-nickname）: 空のリポジトリで `npx specdojo init --yes --provider claude --nickname taro --no-tmux` の後に `npx specdojo orchestrator brief` を流す。期待する結果は、`missing-nickname` の注意が出ないこと。trial-ja.log・trial-en.log では出ている。`--yes` では手元の設定に書かない仕様かもしれない。
- 数え直せなかった数字: commit の総数 126（commits.txt は merge を含まない）、タグ v0.21.0 の実物、GitHub Actions の結果、main の ci のテストの成功 9,753 件。オーケストレーターが cli の Git と gh で確かめ直す必要がある。merge を除く commit 52 と変更ファイル 460（追加 27・変更 433）は資料から数え直し、入力と一致した。
- 要確認: `init --kata-locale en` でも project の置き場が `docs/ja/projects/` になる（trial-en.log の `base_path`）。仕様か漏れかを設計書で確かめていない。
- リリースの進め方の主な指摘: (1) release-facts.md では develop の Onboarding は a80c548（11:17 UTC）で既に落ちており、その後に公開の候補 f265280 を載せている。(2) tools/release/publish.mjs は npm の承認が段 8、サイトの公開の確かめが段 9 で、PJR-NGHM の完了条件の順番と逆。直す案は個票の「起票の候補」の 1〜3。
- 作業内容の表の行 2（直して、テストと文書をそろえる）は、この項目の完了条件が起票と修正を禁じているため `open` のまま理由をメモに書いた。
- 起票の候補 12 件は個票の「起票の候補」にある（題・重さ・理由）。起票はしていない。Windows のパスの比較の残りは PJR-3XEB が進行中のため候補から外した。
- 競合の事実（Spec Kit・Kiro・OpenSpec・BMAD）は 2026-12-26 に公式のページを要約する道具を通して読んだもので、原文の全文は見ていない。前回のレビューの競合の章は入力に本文が無く、引き写しは無い。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` の script が無い。個票には Markdown リンクを使わず、wikilink と autolink だけで書いた）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-N6Q2` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-N6Q2` | `cli`      | `feature/night-1226-audit` | `exec/prj-0001-PJR-N6Q2` | unchanged | not applicable | not applicable (no changes) | 2026-12-25T16:12:15.933Z |
| `prj-0001:PJR-N6Q2` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-N6Q2` | unchanged | not applicable | not applicable (no changes) | 2026-12-25T16:12:15.933Z |

<!-- markdownlint-enable MD013 -->
