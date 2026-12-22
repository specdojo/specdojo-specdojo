---
specdojo:
  id: prj-0001:xer-pjr-psfy-20261222t034851z-b1ff30ab
  type: exec-result
  task_id: PJR-PSFY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PSFY/20261222T034851Z-b1ff30ab/plan.md
  started_at: "2026-12-22T03:48:58.781Z"
  completed_at: "2026-12-22T04:03:42.972Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 用語集 gl-kata.yaml（102 件）、翻訳標準 translation-standard.md、docs-lint の translation-structure 検査とテストを作り、英語版 41 件にかけた。error 73（版 35、リンク 26、表 7、コード 3、見出し 2）、warning 47（別名 summary を足す前の実測 50 から該当 3 件を引いた数）。古い訳の検出は fresh 6、stale 1、版の記録なし 34。結果は個票の対応結果に記載し、英語版の文書は直していない。変更ファイル: cli:docs/ja/product/010-business-specs/060-glossary/gl-kata.yaml、cli:docs/ja/product/010-business-specs/060-glossary/gl-common.yaml、cli:docs/ja/specdojo/standards/translation-standard.md、cli:packages/docs-lint/src/translation-structure.ts、cli:packages/docs-lint/src/validate-translation-structure.ts、cli:packages/docs-lint/bin/specdojo-docs-lint.js、cli:packages/docs-lint/README.md、cli:tests/packages/docs-lint/translation-structure.test.ts、cli:tests/docs/specdojo/translations.test.ts、cli:vitest.docs.config.ts、個票 pjr-psfy-i18n-docs-glossary-check.md。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/060-glossary/gl-common.yaml`: 変更
- `cli:packages/docs-lint/README.md`: 変更
- `cli:packages/docs-lint/bin/specdojo-docs-lint.js`: 変更
- `cli:vitest.docs.config.ts`: 変更
- `cli:docs/ja/product/010-business-specs/060-glossary/gl-kata.yaml`: 追加
- `cli:docs/ja/specdojo/standards/translation-standard.md`: 追加
- `cli:packages/docs-lint/src/translation-structure.ts`: 追加
- `cli:packages/docs-lint/src/validate-translation-structure.ts`: 追加
- `cli:tests/docs/specdojo/translations.test.ts`: 追加
- `cli:tests/packages/docs-lint/translation-structure.test.ts`: 追加

## 3. 申し送り

- 試しの訳の前に、gl-kata.yaml の訳語を利用者が確かめる。完了条件（用語集 done criteria、英語版 completion criteria）、店主代表（shop owner representative、shop representative）、論点（point at issue、question）は、用語集と英語版のどちらに合わせるかを決める。
- 成果物カタログ prj-0001:dct-glossary に gl-kata の項目がない。範囲の外なので足していない。足すかどうかを判断する。
- npm のスクリプトの案（cli:package.json、未変更）: "validate:translations": "node packages/docs-lint/bin/specdojo-docs-lint.js translation-structure"。今は error が残るため、check へ入れるのは英語版を直した後にする。
- ドキュメント構成ガイドの「翻訳文書」とドキュメント編集ガイドの検査の一覧から、翻訳標準と新しい検査へ案内する変更は、範囲の外なので行っていない。
- 新しいサブコマンドを npm から使うには、@specdojo/docs-lint の次の版の公開が要る。
- CHANGELOG に書く事項: `specdojo-docs-lint translation-structure`（英語版と原文の見出し・ID・リンク・コード・表・翻訳元の版を突き合わせ、用語集の訳語が見当たらない語を知らせる）と、翻訳標準（specdojo:translation-standard）を足した。
- warning の 47 は、別名 summary を足す前の実測 50 から、それで消える 3 件を引いた数。足した後の一覧は出し直していない。cli で `node packages/docs-lint/bin/specdojo-docs-lint.js translation-structure` を流すと確かめられる。
- 作業用の tmp/psfy/freq.mjs は削除が許可されず、project の worktree に残っている（commit の対象外）。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-PSFY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-PSFY` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-PSFY` | merged    | not applicable | `7faedd97d3e7fc26e5cb6fb790129281a14a149c` | 2026-12-22T04:04:22.495Z |
| `prj-0001:PJR-PSFY` | `vscode`   | `develop`              | `exec/prj-0001-PJR-PSFY` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T04:04:22.495Z |

<!-- markdownlint-enable MD013 -->
