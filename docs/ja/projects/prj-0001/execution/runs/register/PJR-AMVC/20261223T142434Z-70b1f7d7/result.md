---
specdojo:
  id: prj-0001:xer-pjr-amvc-20261223t142434z-70b1f7d7
  type: exec-result
  task_id: PJR-AMVC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AMVC/20261223T142434Z-70b1f7d7/plan.md
  started_at: "2026-12-23T14:26:04.532Z"
  completed_at: "2026-12-23T17:58:54.360Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- catalog scaffold --size と init --catalog を、PJR-5TZS で決めた規模別の型の組に合わせ、これまでの large に当たる全部入りを full として足した。名前を決めずに作れる文書は small 5・medium 7・large 14・full 64 件（直す前は small 26・medium 57・large 62 件）。直す前の large の 62 件はすべて full に残る。名前が要る br・sf・uis・bac は、残っている文書と足すコマンドの例を `output_locale` の言語で画面に示す。日本語版・英語版の雛形、スキーマ、テスト、説明の文書を合わせ、個票の作業内容・対応結果・関連ドキュメントを埋めた。関係する単体テスト、build の結合テスト、テストの型検査は通った。全件のテスト・lint・スキーマの検証は流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/`: 2 件（変更 2 件）
- `cli:docs/en/specdojo/references/`: 2 件（変更 2 件）
- `cli:docs/en/specdojo/rulebooks/`: 3 件（変更 3 件）
- `cli:docs/en/specdojo/templates/`: 19 件（変更 19 件）
- `cli:docs/ja/specdojo/guides/`: 2 件（変更 2 件）
- `cli:docs/ja/specdojo/references/`: 2 件（変更 2 件）
- `cli:docs/ja/specdojo/rulebooks/`: 3 件（変更 3 件）
- `cli:docs/ja/specdojo/templates/`: 19 件（変更 19 件）
- `cli:docs/specdojo/schemas/v1/`: 1 件（変更 1 件）
- `cli:src/catalog/`: 6 件（変更 5 件、追加 1 件）
- `cli:src/catalog/messages/`: 2 件（変更 2 件）
- `cli:src/init/`: 1 件（変更 1 件）
- `cli:tests/fixtures/catalog-locale/`: 2 件（変更 2 件）
- `cli:tests/fixtures/init-locale/`: 1 件（変更 1 件）
- `cli:tests/src/build/`: 1 件（変更 1 件）
- `cli:tests/src/catalog/`: 6 件（変更 5 件、追加 1 件）
- `cli:tests/src/init/`: 1 件（変更 1 件）

## 3. 申し送り

- indie の判断が要る: atc-index の rulebook は 0.18.0 から非推奨で、必須の根拠の tsp-index も非推奨で雛形に無い。完了条件に従い、cbt-policy を前提にして large に入れた。このまま残すか、cbt-contracts などの後継に替えるかを決める。
- indie の判断が要る: PJR-5TZS は dmd-index を「データモデル」と書いているが、実際の型は「データ移行設計」である。large に残すか、別の型に替えるかを決める。
- large には、dmd-index の前提の mip-index と、atc-index の前提の cbt-policy も足した。large が medium に加える型は 5 種でなく 7 種になる。
- 直していない文言: cli:src/commands/init.ts の --catalog の説明と、cli:src/shared/messages/ja.ts・en.ts の --size &lt;small|medium|large&gt; に full が無い。個票が直すコードを cli:src/catalog/ と cli:src/init/init.ts に限っているため残した。別の todo で直す。
- 完了条件に挙がっていない civic-tech-starter-guide と trc-requirements-to-specs-rulebook も、記述の食い違いをなくすため日本語版・英語版を直した。
- 既存のカタログは変わらない。size: large の既存のプロジェクトで catalog scaffold を流すと、足りないファイルだけを新しい large の組で作る。全部入りを続けるには size を full に変える。--force は、今ある文書が消えるファイルを書き直さずエラーにする。
- catalog scaffold --plan は、規模の外の型でも plan で採用と決めれば作る。今のカタログにある文書を plan の判定なしに落とす場合はエラーにする。
- CHANGELOG に書く事項は個票の対応結果に記した。CHANGELOG.md と保護された設定は変えていない。
- 消せなかった一時ファイル: cli:tmp/amvc/list.ts（前の試行が作成、commit の対象外）。
- cli の Git の差分は、実行環境の制約で見られなかった。統合の前に差分を確かめてほしい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-AMVC` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-AMVC` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-AMVC` | merged    | not applicable | `f43b9aa089559dd519c5c4b4a4d06fb0da7c00c0` | 2026-12-23T17:59:21.261Z |
| `prj-0001:PJR-AMVC` | `vscode`   | `develop`              | `exec/prj-0001-PJR-AMVC` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T17:59:21.261Z |

<!-- markdownlint-enable MD013 -->
