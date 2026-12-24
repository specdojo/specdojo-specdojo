---
specdojo:
  id: prj-0001:pjr-8b9e-project-base-path-locale
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-24T13:18:47Z"
  due_on: "2027-01-05"
  block_reason: "parent validation failed: cli:test-integration"
  derived_from:
    - PJR-FJVR
  commit_type: fix
  commit_scope: docs
---

# PJR-8B9E project の置き場を base_path から引き、言語の違う人の共同作業の進め方をガイドに書く

## 1. 概要

docs/en に置いた project が、履歴の検査・文書サイト・grade の対象から漏れるのを直し、日本語と英語の人が 1 つの project で働く進め方をガイドに足す

## 2. 入力

- 2026-12-24 に indie が、推奨の案どおりに起票して進めることを承認した。変更は cli の feature ブランチに入れる
- PJR-FJVR No 18 の案 C: 設定の `base_path` から引く
- 言語の違う人が 1 つの project で働くときは、記録の言語を 1 つに決め、会話だけを各自の言語にする。この進め方をガイドに足すことも indie が承認した

## 3. 完了条件

- 次の 3 か所が、project の文書の置き場を `docs/ja/projects` に固定せず、設定の `projects.<project-id>.base_path` から引く: 履歴ファイルのリンクの検査（`cli:packages/docs-lint/src/validate-history-links.ts`）、文書サイトの採点結果の探索（`cli:packages/docs-site/.vitepress/grade-records.ts`）、`grade` の対象の選び方（`cli:src/grade/target-discovery.ts` の `--rulebook-changed` が見る rulebook の置き場を含む）。
- `base_path` が `docs/en/projects/<project-id>` の project で、3 か所とも対象を見つけるテストがある。`docs/ja` の project と `docs/en` の project が 1 つの設定に並ぶ場合も確かめている。
- 設定が無い・読めないときと、対象の glob を引数で明示したときは、今までと同じ動きをする。`docs/ja` の project だけの利用者の結果は変わらない。
- 1 つの project の置き場は 1 か所のままとする。1 つの project を 2 つの言語の置き場に分ける機能は作らない。
- 同じように置き場を固定している箇所がほかに無いかを `src/` と `packages/` で調べ、一覧と直す必要の有無を対応結果に書く。3 か所のほかは直さない。
- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md` に、使う言語の違う人が 1 つの project で働くときの進め方がある。中身は次のとおりとする: 記録の言語は `output_locale` で 1 つに決める。会話は各自の言語でよく、別の言語で話しかけると会話だけがその言語になる。`output_locale` はリポジトリ全体の設定で、個人の設定では変えられない。決めた言語の記録が読みにくい人は、オーケストレーターに自分の言語での要約を頼める。
- 設定リファレンスの `base_path` の説明が、直した後の動きと合っている。
- 動きを変える所には再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- 日本語の文書を変えたら、同じ箇所の英語版（`docs/en/` の対応する文書）も訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。訳を直さずにハッシュだけを合わせない。
- 公開済みの版の変更履歴は変えない。`CHANGELOG.md` も変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（影響が無ければ「なし」）。
- 保護された設定（`package.json`・`lefthook.yml`・`.specdojo/`・`.agents/` など）の変更が要るときは、書き換えずに、案を個票の対応結果と報告の `handoff` に書く。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストと `docs:build` は executor が流さず、報告の validations にも載せない。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の指摘と案: [[prj-0001:pjr-fjvr-audit-0200-docs-quality]] の No 18、[[prj-0001:pjr-6j3d-audit-rest-grade]] の案 C
