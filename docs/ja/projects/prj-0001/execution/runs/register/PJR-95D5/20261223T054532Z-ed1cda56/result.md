---
specdojo:
  id: prj-0001:xer-pjr-95d5-20261223t054532z-ed1cda56
  type: exec-result
  task_id: PJR-95D5
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-95D5/20261223T054532Z-ed1cda56/plan.md
  started_at: "2026-12-23T05:45:44.343Z"
  completed_at: "2026-12-23T05:57:32.264Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- コマンドリファレンス 3 件（orchestrator・register・setup）を翻訳標準と用語集に従って英訳し、個票の作業内容と対応結果を更新した。見出し・表の行・箇条書きとコード区切り・wikilink の数は原文と一致した。translation-structure の検査は executor の権限では流せず、親の検証と orchestrator に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 追加
- `cli:docs/en/specdojo/references/command-reference-register.md`: 追加
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 追加

## 3. 申し送り

- `translation-structure` の検査は、実行の許可が無く executor では流せていない。error は親の検証、用語の警告は orchestrator が確かめる。
- 日本語を残した箇所は、バッククォートの中の実際の値だけである（handoff の題の既定値、計画の題と表の列名、個票の章名と作業内容の列名、event に残る値の例）。初出に英語の説明を添えた。
- 用語集に無い語の訳（場所は個票の対応結果）: 統括 = coordinator、待ち受け = waiting for input、合図 = signal、標準の自動継続 = standard automatic continuation、手当て = remedy、要約値 = digest、公開用のブランチ = branch for publication、移行のお知らせ = migration notice、配った写し = distributed copy、残す判断 = decision to keep、利用リポジトリ = adopting repository、本体の作業版 = working version of SpecDojo itself、付属ファイル = supplementary file、常時稼働ホスト = always-on host。
- 参照先の英語版がまだ無いもの: `specdojo:command-reference-exec`（register の `register branch-merge` から参照）。
- 原文の要確認 1: setup の「移行のお知らせ（notice）」が指す本書の「入れる前の移行の確かめ」という章は原文に無い。訳は “Checking migrations before installing” とした。原文の参照を直すかの判断が要る。
- 原文の要確認 2: register の「register update」の「次を確かめ、どれかに当たれば」は、続く箇条書きが満たすべき条件なので、文字どおりには逆の意味になる。訳は、満たさないものがあれば拒否するとした。原文を直すのが望ましい。
- 範囲の外: 英語版の `quick-start-guide.md` に、setup を “CLI Command Reference: Setup and Configuration (Japanese)” と呼ぶ表示名が 2 か所残る。今の題は “CLI Command Reference (Setup and Settings)” である。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-95D5` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-95D5` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-95D5` | merged    | not applicable | `ce85a55c67f8e88843456694cb9a462914117d98` | 2026-12-23T05:58:18.903Z |
| `prj-0001:PJR-95D5` | `vscode`   | `develop`              | `exec/prj-0001-PJR-95D5` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T05:58:18.903Z |

<!-- markdownlint-enable MD013 -->
