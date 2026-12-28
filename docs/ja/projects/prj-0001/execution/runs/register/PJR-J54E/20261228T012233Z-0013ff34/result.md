---
specdojo:
  id: prj-0001:xer-pjr-j54e-20261228t012233z-0013ff34
  type: exec-result
  task_id: PJR-J54E
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-J54E/20261228T012233Z-0013ff34/plan.md
  started_at: "2026-12-28T01:22:46.382Z"
  completed_at: "2026-12-28T01:42:14.365Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-docs, cli:test-unit"
---

# Edit Result

## 1. 実施内容

- `specdojo kata confirm &lt;kata...&gt; --by &lt;name&gt; --ref &lt;id&gt;` を追加しました。人が確定した型の rulebook・recipe・sample・template をまとめて `ready` に上げ、確定した人・時刻・根拠・ファイルを `execution/kata/confirmations/` に記録します。
- 確定できるのは名簿の人だけで、agent の実行環境からは拒否します。未決の目印、廃止した型、宣言とファイルの食い違いが 1 つでもあれば、何も変えずに理由を示します。`--dry-run` で事前に確認できます。
- 採点が合格でない場合や採点後に型が変わった場合は、警告を出して続行します。翻訳の `status` は変えず、原文と合っていた翻訳だけ `source_hash` を変更後の原文に合わせます。
- 親の検証では `npm run test:unit` と `npm run test:docs` が失敗しています。出力の抜粋では、`tests/src/kata/command.test.ts` の 600 行目が期待する `kata` のサブコマンド一覧に `confirm` が含まれていません。このテストファイルは変更一覧にありません。
- 親の検証の `typecheck`、`lint:ts`（エラー 0 件、警告 59 件）、`test:integration`、`validate:schema` は通りました。`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2` も通りました。
- executor の報告では、実物の型の写しで試すと、確定前の 61 種のうち 39 種が本文の目印で止まります。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`: 英語版のガイドを、`kata confirm` の追加に合わせて更新しました。
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 英語版のコマンドリファレンスを、`kata confirm` の追加に合わせて更新しました。
- `cli:docs/en/specdojo/references/directory-layout-reference.md`: 英語版のディレクトリ構成リファレンスを、確定の記録の追加に合わせて更新しました。
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 日本語版のガイドを、`kata confirm` の追加に合わせて更新しました。
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 日本語版のコマンドリファレンスを、`kata confirm` の追加に合わせて更新しました。
- `cli:docs/ja/specdojo/references/directory-layout-reference.md`: 日本語版のディレクトリ構成リファレンスを、確定の記録の追加に合わせて更新しました。
- `cli:src/kata/command.ts`: `kata` コマンドに `confirm` サブコマンドを追加しました。
- `cli:tests/src/shared/command-shape.snapshot.json`: コマンドの形のスナップショットを、`kata confirm` の追加に合わせて手で更新しました。
- `cli:src/kata/confirm.ts`: 型をまとめて `ready` に上げ、承認した人・時刻・根拠・ファイルを記録する処理を新規に追加しました。
- `cli:tests/helpers/kata-confirm-fixture.ts`: `kata confirm` のテストで使う補助コードを新規に追加しました。
- `cli:tests/src/kata/confirm.integration.test.ts`: `kata confirm` の統合テストを新規に追加しました。executor の報告では、使い捨ての Git リポジトリ 2 つを使う 15 件が通っています。

## 3. 申し送り

- 親の検証の `npm run test:unit` と `npm run test:docs` が失敗しています。`tests/src/kata/command.test.ts` の 600 行目付近にある `kata` のサブコマンド一覧の期待値に `confirm` を加え、両方を再実行する必要があります。
- 確定前の 61 種のうち 39 種（61 ファイル: sample 45・template 9・recipe 5・rulebook 2）が、本文に残る `_UNDECIDED_`・`_TODO_` で止まる。sample が例の内容として持つ目印を認めるかは、人の判断が要る。
- cbt の recipe・`stsd` の rulebook・いくつかの template は、目印の使い方を説明する文がコードの表記になっていない。インラインコードにすれば通る。
- `dmd-index` の rulebook には、`ready` にする前に解消すると書いた未決の事項が実際に残っている。
- rulebook の無い型（`pjr-*-template`、`dct-*-template` など）は、このコマンドでは確定できない。
- 確定すると内容のハッシュが変わるため、`grade --changed-only` は確定した型を選び直す。手で直したときと同じ動きである。
- 翻訳の標準は、訳を直さずに `source_hash` だけを合わせることを禁じている。このコマンドは `status` だけの変更に限って付け替える。この例外を標準に追記するかを決める必要がある。
- 実物の型での下見は採点の記録を含めずに行ったため、採点の警告が何件出るかは確かめていない。
- CHANGELOG の区分（Added）と文案は、個票の対応結果に書いた。
- 使い捨ての `tmp/j54e/` が残っている。削除が許可されなかったためで、commit の対象外である。
- 適用外の検証: `npm run validate:history-links`（project の package.json にこの script が無いため）

## 4. 進め方

型の確定は人の判断とし、コマンドはその判断を記録する道具として実装しました。承認は渡した組全体に対するものと扱い、止まる理由が 1 つでもあれば一部だけを上げず、何も変えない方式にしています。
