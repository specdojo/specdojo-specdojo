---
specdojo:
  id: prj-0001:xer-pjr-j54e-20261228t012233z-0013ff34
  type: exec-result
  task_id: PJR-J54E
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-J54E/20261228T012233Z-0013ff34/plan.md
  started_at: "2026-12-28T01:22:46.382Z"
  completed_at: "2026-12-28T02:18:15.470Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `kata confirm` の目印の条件を狭め、サブコマンドの一覧の期待値、翻訳の標準の例外（日英）、下見の結果、CHANGELOG の文案を直した。関わるテスト 54 件が通った。`draft` の 61 種で止まるのは `dmd-index` だけである。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/en/specdojo/references/directory-layout-reference.md`: 変更
- `cli:docs/en/specdojo/standards/translation-standard.md`: 変更
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/references/directory-layout-reference.md`: 変更
- `cli:docs/ja/specdojo/standards/translation-standard.md`: 変更
- `cli:src/kata/command.ts`: 変更
- `cli:tests/src/kata/command.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:src/kata/confirm.ts`: 追加
- `cli:tests/helpers/kata-confirm-fixture.ts`: 追加
- `cli:tests/src/kata/confirm.integration.test.ts`: 追加

## 3. 申し送り

- `dmd-index` は、rulebook の 23 行目に recipe と template の要否の未決（`_UNDECIDED_:`）が残るため `kata confirm` で止まる。確定の前に人の判断が要る。残りの 60 種は止まらず、149 ファイルを上げ、英語版 146 件のハッシュが追従する。
- 警告は 9 件で、すべて `nfr-*` の recipe が未判断（`undecided`）というもの。下見の写しに採点の記録を含めていないため、採点の警告の数は確かめていない。
- 下見は CLI の入口ではなく、同じ処理の関数 `confirmKata` を一時のテスト `tmp/j54e/survey.test.ts` から `dryRun` で呼んだ。スクリプトの直接実行は承認が要り、できなかった。
- `rm` に承認が要るため、`tmp/j54e/` の一時ファイルを消せていない。commit の対象外だが、不要なら削除してほしい。
- rulebook の無い型（`pjr-*-template`、`dct-*-template` など）は `kata confirm` では確定できない。
- 確定すると内容のハッシュが変わるため、`grade --changed-only` は確定した型を選び直す。記録の `previous_content_hash` が、採点したときの内容と対応する。
- CHANGELOG に書く事項（区分 Added）の文案は、個票の対応結果の「CHANGELOG に書く事項」に書いた。
- 適用外の検証: `npm run validate:history-links`（プロジェクトのリポジトリの package.json に validate:history-links の script が無い）
- 人の確認が必要: `npx specdojo-docs-lint translation-structure docs/en/specdojo/standards/translation-standard.md docs/en/specdojo/references/command-reference-setup.md`（この環境では実行に承認が要るため流せなかった。cli のリポジトリで流し、英語版 2 件の構造が原文と合うことを確かめてほしい。翻訳元のハッシュは sha256sum で今の原文と一致することを確かめた）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-J54E` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                    | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-J54E` | `cli`      | `feature/next-0230` | `feature/kata-confirm-command` | merged    | not applicable | `2798ecd7861a68ed7a74080c699ff3ab02dd4de6` | 2026-12-28T02:19:00.835Z |
| `prj-0001:PJR-J54E` | `vscode`   | `develop`           | `feature/kata-confirm-command` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T02:19:00.835Z |

<!-- markdownlint-enable MD013 -->
