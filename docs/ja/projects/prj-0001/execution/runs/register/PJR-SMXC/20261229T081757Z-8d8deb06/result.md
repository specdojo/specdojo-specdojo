---
specdojo:
  id: prj-0001:xer-pjr-smxc-20261229t081757z-8d8deb06
  type: exec-result
  task_id: PJR-SMXC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SMXC/20261229T081757Z-8d8deb06/plan.md
  started_at: "2026-12-29T08:18:09.654Z"
  completed_at: "2026-12-29T08:29:28.320Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `catalog validate` の `based_on` の解決で、導入した package に同梱の `specdojo:` の文書と、宣言したプロダクトリポジトリの文書を探すようにした。Markdown と YAML で同じ動きで、どこにも無い ID は今までどおりエラーになる。3 通りのテスト、ドキュメントメタ情報標準の日英の説明、個票の対応結果を更新した。テストの実行は親の検証に任せた。prj-0001 の誤検知 3 件が消えたかは未確認。

## 2. 変更ファイル

- `cli:docs/en/specdojo/standards/document-metadata-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/document-metadata-standard.md`: 変更
- `cli:src/catalog/build-references.ts`: 変更
- `cli:src/catalog/catalog.ts`: 変更
- `cli:src/catalog/known-document-ids.ts`: 追加
- `cli:tests/src/catalog/known-document-ids.test.ts`: 追加

## 3. 申し送り

- 2 回目の後に、開発版の `catalog validate` を prj-0001 に流し直し、誤検知 3 件が消えたかを PM が確かめる。executor の環境では、このコマンドの実行に承認が要り、流せなかった。
- prj-0001 の実際の違反 3 件（ifx-cmd の 2 文書）は残っている。残したまま 0.23.0 に上げると commit が `catalog validate` で止まるため、上げる前にカタログを直す。
- 宣言したプロダクトリポジトリが手元に無いと、そこにしか無い ID は「解決できません」のエラーになる。
- 日本語版の用語集の rulebook とドキュメントメタ情報標準は、`status: ready` のまま変えた。確定の扱いを変えるかは人が決める。
- `cli:docs/en/specdojo/guides/exec-config-guide.md` は、この作業の前から翻訳元より古い（`index stale-translations`）。範囲の外なので変えていない。
- `CHANGELOG.md` は変えていない。個票の「変更履歴の「移行の注意」の文案」を公開の準備で写す。2 回目の内容も文案に足した。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの `package.json` に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-SMXC` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                           | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-SMXC` | `cli`      | `feature/next-0230` | `feature/yaml-based-on-and-gl-status` | merged    | not applicable | `06c8fbdfa92fc4bac59da564812361e559d31cfd` | 2026-12-29T08:29:59.649Z |
| `prj-0001:PJR-SMXC` | `vscode`   | `develop`           | `feature/yaml-based-on-and-gl-status` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T08:29:59.649Z |

<!-- markdownlint-enable MD013 -->
