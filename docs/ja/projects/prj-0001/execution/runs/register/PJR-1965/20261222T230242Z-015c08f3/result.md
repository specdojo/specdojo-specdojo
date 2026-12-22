---
specdojo:
  id: prj-0001:xer-pjr-1965-20261222t230242z-015c08f3
  type: exec-result
  task_id: PJR-1965
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1965/20261222T230242Z-015c08f3/plan.md
  started_at: "2026-12-22T23:02:50.751Z"
  completed_at: "2026-12-22T23:13:53.796Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 標準 5 件の英語版を cli:docs/en/specdojo/standards/ に draft で新規作成し、個票の作業内容と対応結果を更新した。行数・表の行数・リンクの回数は grep で原文と照合した。translation-structure は executor から起動できず、構造の合否は親の検証（test:docs）に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/standards/document-metadata-standard.md`: 追加
- `cli:docs/en/specdojo/standards/git-branching-standard.md`: 追加
- `cli:docs/en/specdojo/standards/guide-authoring-standard.md`: 追加
- `cli:docs/en/specdojo/standards/id-and-file-naming-standard.md`: 追加
- `cli:docs/en/specdojo/standards/job-definition-standard.md`: 追加

## 3. 申し送り

- translation-structure を executor から起動する許可が出なかったため、構造の error と用語の warning は未確認。error は親の検証の `test:docs`（translations.test.ts）で確かめ、用語の warning はレビューで `specdojo-docs-lint translation-structure` を流して確かめる。
- 日本語を残した箇所は id-and-file-naming-standard.md だけ。日本語ファイル名の実例と接尾辞 `-共通`、英語と日本語の用語の対応表で、原文の日本語を示す必要があるため残し、英語の説明を添えた。
- 用語集に無い語と訳: レビュー単位=review unit、単独運用/複数人運用/複数 actor 運用=solo/multi-person/multi-actor operation、sync ブランチ=sync branch、3層の変更経路=three layers of change paths、防護柵=guardrail、職務分離=segregation of duties（以上 git-branching-standard）、文脈の目印=context marker、生成時/記入プレースホルダ=generation-time/fill-in placeholder（以上 document-metadata-standard）、導入ブロック=introduction block（guide-authoring-standard）、正規ID/ローカル参照=canonical ID/local reference、言語中立/言語スコープ=language-neutral/language scope（以上 id-and-file-naming-standard）、実行枠=execution slot、凍結=freeze（以上 job-definition-standard）。用語集へ足すかは統括で判断する。
- guide の導入ブロックの「対象読者」は、用語集の intended readers ではなく、既存の英語版 guide のラベル Audience に合わせた。
- 英語版がまだ無く章の名前を挙げた参照先: reference-authoring-standard・standard-authoring-standard・philosophy-authoring-standard（Frontmatter conventions）、specdojo-config-reference（Keys of `repos`、Local settings、`sync`）、command-reference-deliverables（`index stale-translations`）、command-reference-grade（`grade`）、command-reference-exec（`job`）。英語版ができたら見出しと照合する。
- 英語版が無く章の指定もない参照先: template-authoring-standard、cdr-rulebook、needs-to-implementation-philosophy、job-sequence-guide、sysd-job-execution。
- Markdown リンクで参照する未訳の標準 4 件（reference・standard・philosophy・template の authoring-standard）と guide-content.schema.yaml は docs/ja の側を指した。英語版ができたら docs/en の側へ替える。
- cli:docs/en/specdojo/rulebooks/prj-overview-rulebook.md は、メタ情報標準の章を “Document revision and retirement, and life cycle change management” と呼び、見出し “Revising and retiring documents and managing life cycle changes”（rulebook-authoring-standard の呼び方に合わせた）と一致しない。範囲の外なので直していない。
- git-branching-standard の commit メッセージの例は、翻訳標準の「コードブロックの日本語の行は訳す」に従って英語にした。本文の「要約は日本語で書く」と見た目が食い違うため、レビューで扱いを確かめる。
- 作業用の tmp/t1965/terms.mjs（未実行）が task worktree に残っている。削除の許可が出なかった。tmp/ は commit の対象外だが、worktree を残す場合は手で消す。
- 親の検証に当たる cli の `npm run lint:md:changed` を誤って 1 回実行した。指摘は出なかったが、親の結果を正とする。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-1965` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-1965` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-1965` | merged    | not applicable | `7e1b6c25dbb4be93903868728780c14b615d5dc9` | 2026-12-22T23:14:36.444Z |
| `prj-0001:PJR-1965` | `vscode`   | `develop`              | `exec/prj-0001-PJR-1965` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T23:14:36.444Z |

<!-- markdownlint-enable MD013 -->
