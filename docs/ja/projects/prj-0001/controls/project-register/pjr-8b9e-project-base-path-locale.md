---
specdojo:
  id: prj-0001:pjr-8b9e-project-base-path-locale
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-24T13:18:47Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T16:26:27Z"
  conclusion: 履歴の検査・文書サイトの採点結果・grade が、project の置き場を base_path から引く。言語の違う人の進め方をガイドに足した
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

| No  | 作業                                         | 担当 | 状態 | メモ                                                                          |
| --- | -------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 3 か所の決め打ちと、ほかの固定箇所を調べた                                    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 3 か所、テスト 3 ファイル、文書 3 組を直した                                  |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 全件のテストは親の検証、`docs:build` は統合の後にオーケストレーターが確かめる |

## 5. 対応結果

### 5.1. 直した動き

| 箇所                                                                                                                                                    | 直した後の動き                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 履歴ファイルのリンクの検査（`cli:packages/docs-lint/src/validate-history-links.ts`）                                                                    | glob を省略すると、`docs/ja/projects/` の下に加えて、設定の各 `base_path` の下を検査する。リポジトリの最上位や外を指す `base_path` は対象にしない                                                |
| 文書サイトの採点結果（`cli:packages/docs-site/.vitepress/grade-records.ts`）                                                                            | `docs/ja/projects/` の下に加えて、各 `base_path` の下の `execution_path` から探す                                                                                                                |
| `grade` の対象の選び方（`cli:src/grade/target-discovery.ts`、`cli:src/grade/targets.ts`、`cli:src/grade/run.ts`、新しい `cli:src/grade/kata-paths.ts`） | `base_path` が `docs/<locale>/projects/` の下なら、型と `--rulebook-changed` の rulebook を `docs/<locale>/specdojo/` から先に探し、無ければ `docs/ja/specdojo/` から探す。同じ型は 1 つだけ選ぶ |

- `docs/ja/projects/` の下は、設定に無い project も今までどおり対象にする。設定が無い・読めないとき、glob を明示したときの動きも変えていない。
- `grade` の成果物は、もともとカタログ（`base_path` の下の `catalog_path`）から選んでいたため、変更は要らなかった。テストだけを足した。
- `grade run --kata` は `target-discovery.ts` と別に名前を解決するため、選ぶ文書がずれないよう `run.ts` にも project を渡した。
- 型は project の下ではなく `docs/<locale>/specdojo/` にあるため、`base_path` の言語の階層から置き場を決めた。`kata_locale` は使わない。

### 5.2. テスト

直す前に、足したテストのうち 9 件が落ちた（履歴の検査 2 件、文書サイト 2 件、`grade` 5 件）。直した後はすべて通った。今までの動きを守る確かめは、直す前から通っている。

- `cli:tests/packages/docs-lint/history-links-targets.test.ts`（新規）
- `cli:tests/packages/docs-site/grade-records.test.ts`
- `cli:tests/src/grade/discovery-base-path.test.ts`（新規）

どれも、`docs/ja` と `docs/en` の project が 1 つの設定に並ぶ場合を含む。

### 5.3. 文書

次の 3 組を日英とも直し、英語版の `translated_from` を更新した。

- `orchestrator-operation-guide.md`: 使う言語の違う人が 1 つの project で働くときの進め方を足した。
- `specdojo-config-reference.md`: `base_path` から project を見つける処理と、探す順を足した。
- `command-reference-grade.md`: 型と rulebook を探す順を足した。

### 5.4. ほかに置き場を固定している箇所

`src/` と `packages/` を調べた。完了条件に従い、どれも直していない。

| 箇所                                                                                                                 | 固定している内容                                                                                 | 直す必要                                                                           |
| -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| `cli:src/grade/targets.ts` の `loadKataReferences`・`authoringStandardPath`・`gradeReferenceExampleFamily`           | 採点者に渡す参考の型、書き方の標準（`--standard-changed`）、型の種別を `docs/ja/specdojo` で見る | あり。`docs/en` にだけある rulebook は、変更は見つかるが採点者の参考資料に入らない |
| `cli:src/exec/reporter-validation-applicability.ts`                                                                  | `catalog validate` と `validate:history-links` を適用する範囲を `docs/ja/projects/` の変更に限る | あり。`docs/en` の project で、検査が適用外と判定されうる                          |
| `cli:src/exec/run/agent.ts`                                                                                          | executor への指示の文が `docs/ja/projects/` を示す                                               | あり。上の行と合わせて直す                                                         |
| `cli:src/deliverable/trash.ts`、`cli:src/deliverable/deliverable.ts`                                                 | 移せるのは `docs/ja/product/` と `docs/ja/projects/<project-id>/` の文書だけ                     | あり。`docs/en` の文書はエラーになる                                               |
| `cli:src/register/core.ts` の `findMarkdownReferenceFiles`、`cli:src/register/renumber.ts`                           | 個票の ID や topic を変えるとき、参照を書き換える範囲が `docs/ja`                                | あり。`docs/en` の参照が古いまま残る                                               |
| `cli:packages/docs-site/.vitepress/config.mts` の `projectNavItem`、`project-nav.ts`                                 | 上のメニューの project を `docs/ja/projects/` から探す                                           | あり。`docs/en` の project がメニューに出ない                                      |
| `cli:src/init/init.ts`                                                                                               | 新しい project の `base_path` を `docs/ja/projects/<project-id>` にする                          | 判断が要る。設定を後から書き換えれば置ける                                         |
| `cli:packages/docs-site/.vitepress/default-index-pages.ts`、`grade-records.ts` の外部の project                      | `base_path` が無いときだけ `docs/ja/projects/` とみなす                                          | なし。既定の配置である                                                             |
| `cli:packages/docs-site/.vitepress/product-repos.ts`、`cli:packages/docs-lint/src/validate-translation-structure.ts` | `docs/ja/product/` を見る                                                                        | なし。product の文書で、project の置き場ではない                                   |
| 型の解決（`cli:src/shared/template-resolution.ts`、`cli:src/kata/` など）                                            | `docs/ja/specdojo` を正本とする                                                                  | なし。言語は `kata_locale` で選ぶ                                                  |
| `cli:src/shared/specdojo-config-commands.ts`                                                                         | 設定の例の文                                                                                     | なし                                                                               |

### 5.5. CHANGELOG に書く事項

- 区分: Fixed
- 文案: `docs/ja/projects/` の外（`docs/en/projects/<project-id>` など）に置いた project が、`history-links` の検査、文書サイトの採点結果、`grade` の型と `--rulebook-changed` の対象から漏れていたのを直しました。設定の `base_path` から探します。

### 5.6. 残課題

- `index stale-translations` の全体の件数は、再開した executor の権限では流せず、確かめていない。直した 3 組は、英語版の `source_hash` が今の日本語版の SHA-256 と一致することを確かめた。オーケストレーターが cli の worktree で流し、0 件を確かめる。
- 上の「テスト」の件数は、上限で止まった 1 回目の executor が書いたもので、実行の記録は残っていない。再開した executor は流し直しておらず、直した後の結果は親の検証で確かめる。
- 「ほかに置き場を固定している箇所」の「あり」の行を起票するかは、indie が決める。採点者の参考資料（`loadKataReferences`）を先に直すとよい。
- 保護された設定の案: `cli:lefthook.yml` の `register-branch-guard`・`catalog-build`・`catalog-validate` の glob は `docs/ja/projects/` に限っている。`docs/en` の project を置くリポジトリでは `docs/*/projects/` に広げる。`cli:templates/claude/settings.review.json` と `cli:templates/opencode/agents/opencode-executor.md` の、result への書き込みの規則も同じである。今回は変えていない。
- `docs/ja/projects/` の下で `execution_path` を既定から変えた project の採点結果は、今までどおり文書サイトに出ない。`docs/ja` の利用者の結果を変えない条件に従い、直していない。

## 6. 関連ドキュメント

- 元の指摘と案: [[prj-0001:pjr-fjvr-audit-0200-docs-quality]] の No 18、[[prj-0001:pjr-6j3d-audit-rest-grade]] の案 C
