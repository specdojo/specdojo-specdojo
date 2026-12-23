---
specdojo:
  id: prj-0001:xer-pjr-9xyz-20261223t054540z-24dbff7c
  type: exec-result
  task_id: PJR-9XYZ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-9XYZ/20261223T054540Z-24dbff7c/plan.md
  started_at: "2026-12-23T05:47:24.242Z"
  completed_at: "2026-12-23T05:54:31.264Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `cli:docs/en/specdojo/references/command-reference-exec.md` を翻訳標準と用語集に従って新規に英訳し、個票の作業内容・対応結果・関連ドキュメントを更新した。見出しの番号と順序、表の行の総数、リンク先は原文と一致することを grep で確かめた。構造検査のコマンドは承認が必要で流せていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-exec.md`: 追加

## 3. 申し送り

- `specdojo-docs-lint translation-structure` は executor の権限では承認待ちになり、流せなかった。構造の検査は親の検証（`cli:test-docs`）で、用語の警告は orchestrator が確かめる。コードブロックの中身は機械では比べていない。個票の作業内容の 3 行目は、この理由で `open` のまま残した。
- 残した日本語は「exec smoke」の `（PJR-XXXX・PJR-YYYY）のうち` の 1 か所だけである。CLI（`cli:src/exec/smoke.ts`）がこの文字列のまま読み取る書式なので、英語の説明を添えて残した。
- 対象一覧の例の区切りは「・」から半角のカンマと空白に変えた。CLI は ID だけを拾い、英語の設定では同じ区切りで書き足す。
- 用語集に無く、訳した語: 何をするか = What it does、書式と主なオプション = Syntax and main options、詳しい動き = Detailed behavior、終了コードと安定度 = Exit codes and stability、予約 actor = reserved actor、枠 = slot、区切り = break、取り合い = competition、回（定期実行の） = scheduled run、印 = marker、動作確認用個票 = ticket for smoke tests、確認用個票 = ticket for checking。場所は個票の対応結果に書いた。
- 参照先の英語版がまだ無いもの: `command-reference-grade.md`（章の名前 “grade” は原文の見出しのまま書いた）と `pm-review-viewpoints`（表示名だけで、章の名前は挙げていない）。英語版ができたら見出しの一致を確かめる。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` script が無い（Missing script））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-9XYZ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-9XYZ` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-9XYZ` | merged    | not applicable | `fb4df28ff18fbdf405e416afc0d19e997fbdde1d` | 2026-12-23T05:55:10.200Z |
| `prj-0001:PJR-9XYZ` | `vscode`   | `develop`              | `exec/prj-0001-PJR-9XYZ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T05:55:10.200Z |

<!-- markdownlint-enable MD013 -->
