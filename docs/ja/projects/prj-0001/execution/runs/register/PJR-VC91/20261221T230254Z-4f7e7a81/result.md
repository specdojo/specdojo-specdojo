---
specdojo:
  id: prj-0001:xer-pjr-vc91-20261221t230254z-4f7e7a81
  type: exec-result
  task_id: PJR-VC91
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VC91/20261221T230254Z-4f7e7a81/plan.md
  started_at: "2026-12-21T23:04:14.400Z"
  completed_at: "2026-12-21T23:17:06.092Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 製品の文書 8 件の重い指摘 47 件を実装・関係文書と照らして分類し、当たっているものを直した。方針の決定が要る `bes-task-ready-selected` の F011 は直さず残課題にした。変更したのは対象の 8 文書（cli の docs/ja/product/ の下）と個票 PJR-VC91 だけで、文書ごとの分類・根拠・残課題・CHANGELOG に書く事項は個票の対応結果に書いた。`stsd-register-entry` は重複を削ったが、型が全遷移を図と表の両方に書くよう求めるため、採点の大きさの上限には収まっていない。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-planning.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-sharing.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/sld-specdojo.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-register-entry.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-routine-run.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bes-task-ready-selected.md`: 変更
- `cli:docs/ja/product/030-architecture/010-c4/cnd-specdojo.md`: 変更
- `cli:docs/ja/product/030-architecture/020-infrastructure/ifd-specdojo.md`: 変更

## 3. 申し送り

- 人の判断: 並列の要求を識別する項目を足すか、`run_id` の定義を変えるか（`bes-task-ready-selected` の F011）。
- 人の判断: `stsd-register-entry` の `M-01`。業務の条件を CLI で強制するかと、CLI だけが許す操作（完了した `handoff` の再開を含む）の採否。追う登録項目がない。
- 人の判断: 費用・作業記録の記録単位と保管先、監視結果の保管先・保持期間、進捗報告・議事録の公開範囲。追う登録項目がない。
- 人の判断: Git・GitHub の認証の標準。PJR-CJMN は完了済みで、追う開いた項目がない。
- 確認: PJR-TN43 は Tailscale 経由の Ollama 利用を今の構成として承認したと書くが、技術スタック定義は同じ Mac の中で `host.docker.internal` でつなぐ。`ifd-specdojo` は後者に合わせたので、承認の文が指す構成を確かめる。
- 範囲の外の文書を直す案: `bdd-routine-definition` の `last_skip_reason` の `lease` の説明に、別の端末で完了済みなら消化済みとする場合を足す。`cdt-register-type`・`bdd-register-entry`・`cdfd-register` に `handoff` と遷移 `T-43` を足す。
- 業務データ辞書 8 件（計画の 5 件、共有の 3 件）が未作成のため、`cdsd-planning` と `cdsd-sharing` に `_TODO_` が 1 か所ずつ残る。
- 次の行動: 統合の後に、オーケストレーターが直した 8 文書を採点し直す（個票の作業内容の 4 行目は open のまま）。
- 一時ファイル `tmp/vc91/f.mjs` は削除に承認が要るため残っている。Git の対象外で、commit には入らない。
- 適用外の検証: `npm test`（親の検証が流す）
- 適用外の検証: `npm run docs:build`（親の検証が流す）
- 適用外の検証: `npm run validate:history-links`（project の package.json にこの script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-VC91` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                            | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-VC91` | `cli`      | `feature/prj-0001/product-docs-grade-r5-data` | `exec/prj-0001-PJR-VC91` | merged    | not applicable | `38b057c9ca65beba4ddd050bb3e4b71e97ab59bb` | 2026-12-21T23:18:41.116Z |
| `prj-0001:PJR-VC91` | `vscode`   | `develop`                                     | `exec/prj-0001-PJR-VC91` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T23:18:41.116Z |

<!-- markdownlint-enable MD013 -->
