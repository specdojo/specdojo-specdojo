---
specdojo:
  id: prj-0001:xer-pjr-fad1-20261229t022021z-388d266a
  type: exec-result
  task_id: PJR-FAD1
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-FAD1/20261229T022021Z-388d266a/plan.md
  started_at: "2026-12-29T02:20:34.089Z"
  completed_at: "2026-12-29T02:33:21.787Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 非機能要件の型 9 種の template を日英で draft として作り、rulebook の宣言・成果物リファレンス・翻訳元のハッシュを合わせた。deliverable scaffold は agent の実行中は CLI が拒むため流せず、その旨を個票に書いた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-availability-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-integrity-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-operations-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-performance-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-reliability-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-security-safety-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/nfr-usability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-availability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-integrity-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-operations-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-performance-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-reliability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-security-safety-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-usability-rulebook.md`: 変更
- `cli:docs/en/specdojo/templates/nfr-availability-template.md`: 追加
- `cli:docs/en/specdojo/templates/nfr-index-template.md`: 追加
- `cli:docs/en/specdojo/templates/nfr-integrity-template.md`: 追加
- `cli:docs/en/specdojo/templates/nfr-maintainability-template.md`: 追加
- `cli:docs/en/specdojo/templates/nfr-operations-template.md`: 追加
- `cli:docs/en/specdojo/templates/nfr-performance-template.md`: 追加
- `cli:docs/en/specdojo/templates/nfr-reliability-template.md`: 追加
- `cli:docs/en/specdojo/templates/nfr-security-safety-template.md`: 追加
- `cli:docs/en/specdojo/templates/nfr-usability-template.md`: 追加
- `cli:docs/ja/specdojo/templates/nfr-availability-template.md`: 追加
- `cli:docs/ja/specdojo/templates/nfr-index-template.md`: 追加
- `cli:docs/ja/specdojo/templates/nfr-integrity-template.md`: 追加
- `cli:docs/ja/specdojo/templates/nfr-maintainability-template.md`: 追加
- `cli:docs/ja/specdojo/templates/nfr-operations-template.md`: 追加
- `cli:docs/ja/specdojo/templates/nfr-performance-template.md`: 追加
- `cli:docs/ja/specdojo/templates/nfr-reliability-template.md`: 追加
- `cli:docs/ja/specdojo/templates/nfr-security-safety-template.md`: 追加
- `cli:docs/ja/specdojo/templates/nfr-usability-template.md`: 追加

## 3. 申し送り

- `deliverable scaffold` は agent の実行中は CLI が拒むため（`SPECDOJO_AGENT_ROLE`）、流せなかった。agent の外で、使い捨てのリポジトリに 9 種を載せたカタログを置いて流し、今回の template から文書が作られることを確かめる。
- 性能の測定の表は、sample に合わせて「測定環境・計測条件」を独立した列にした。`nfr-recipe` は「測定方法の中に書く」としており、書き方が違う。`nfr-recipe` には、信頼性の「検証先」と可用性の「記録先」の列の記述も無い。`nfr-recipe` を直すかを決める。
- 測定の表の列の名前は、分冊ごとの rulebook と sample に従った。そのため「判定時期」「判定タイミング」「判定のタイミング」の違いが残る。名前までそろえるには、rulebook と sample の改訂が要る。
- `ready` の rulebook が `draft` の template を指すため、`index kata-column` が 9 件の警告を出す。template を確定すると消える。
- 英語版の `dct-architecture-template.yaml` の翻訳元のハッシュが古い。今回の対象外のファイルのため、直していない。
- 確認に使った `tmp/probe.mjs` を消せず、project の作業ツリーに残した。commit の対象外である。
- CHANGELOG に書く事項: 非機能要件の入口（`nfr-index`）と分冊 8 種の template を、日本語版と英語版で足した。`deliverable scaffold` でこれらの文書を作ると、最小の雛形ではなく、章の見出しと記入欄のある雛形ができる。作成済みの文書は変わらない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-FAD1` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch             | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ----------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-FAD1` | `cli`      | `feature/next-0230` | `feature/templates-nfr` | merged    | not applicable | `2cb3c41211e0c2e60443871e250d654b29bc16b0` | 2026-12-29T02:48:17.081Z |
| `prj-0001:PJR-FAD1` | `vscode`   | `develop`           | `feature/templates-nfr` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T02:48:17.081Z |

<!-- markdownlint-enable MD013 -->
