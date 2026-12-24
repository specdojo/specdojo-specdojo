---
specdojo:
  id: prj-0001:pjr-5bcy-docs-en-remaining-paths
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
  registered_at: "2026-12-24T22:15:34Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T23:10:10Z"
  conclusion: docs/en に置いた project で、docs/ja に固定されていた残りの箇所を base_path から引くようにした
  derived_from:
    - PJR-8B9E
  commit_type: fix
  commit_scope: docs
---

# PJR-5BCY docs/en に置いた project で、docs/ja に固定されている残りの箇所を直す

## 1. 概要

採点者の参考資料、reporter の検証、成果物の移動、参照の書き換え、サイトのメニューが docs/ja だけを見るのを直す

## 2. 入力

- 2026-12-25 に indie が、昼まで自律的に進めることを指示した。起票の候補のうち、方針の判断が要らない不具合として扱う
- cli の変更は feature/post-0200-fixes-2 に入れる

## 3. 完了条件

- PJR-8B9E の対応結果の「ほかに置き場を固定している箇所」で「直す必要」が「あり」の行を、`base_path` の言語の階層か設定から引く形に直してある。対象は、採点者の参考資料と書き方の標準（`cli:src/grade/targets.ts`）、reporter の検証の適用範囲（`cli:src/exec/reporter-validation-applicability.ts`）、executor への指示の文（`cli:src/exec/run/agent.ts`）、成果物の移動（`cli:src/deliverable/`）、個票の ID や topic を変えるときの参照の書き換え（`cli:src/register/core.ts`・`cli:src/register/renumber.ts`）、文書サイトの project のメニュー（`cli:packages/docs-site/.vitepress/`）である。
- PJR-8B9E で作った引き方（`cli:src/grade/kata-paths.ts` など）を使い回し、同じ処理を増やさない。
- `docs/ja/projects/` に置いた project の動きは変わらない。設定が無い・読めないときも今までどおりである。
- `cli:src/init/init.ts` が新しい project を置く場所は変えない。
- 直す範囲の外で見つけたものは直さず、対応結果に挙げる。
- 動きを変える所には再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- 動きの説明がある日本語の文書を直したら、対応する英語版も同じ箇所を訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。
- 保護された設定の変更が要るときは、書き換えずに案を対応結果に書く。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                          |
| --- | -------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 置き場を `base_path` から引く共通の関数にまとめた                             |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 6 か所、テスト 6 ファイル、文書 4 組を直した                                  |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 全件のテストは親の検証、`docs:build` は統合の後にオーケストレーターが確かめる |

## 5. 対応結果

### 5.1. 直した動き

置き場は、新しい `cli:src/shared/project-document-paths.ts` が設定の `base_path` から引く。PJR-8B9E の `cli:src/grade/kata-paths.ts` にあった言語の階層の読み取りもここへ移し、`grade`・`exec`・`deliverable`・`register` で使い回す。文書サイトは `src/` を読めない別の package のため、既存の `readProjectEntries`（`cli:packages/docs-site/.vitepress/default-index-pages.ts`）を使う。

| 箇所                                                                                             | 直した後の動き                                                                                                                                            |
| ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 採点者の参考資料、書き方の標準、実例の種別（`cli:src/grade/targets.ts`）                         | `base_path` が `docs/<locale>/projects/` の下なら `docs/<locale>/specdojo/` を先に、無ければ `docs/ja/specdojo/` を見る                                   |
| reporter の検証の適用範囲（`cli:src/exec/reporter-validation-applicability.ts`）                 | `catalog validate` は対象の project の置き場の変更に、`validate:history-links` は `docs/ja/projects/` と各 `base_path` の下の履歴ファイルの変更に適用する |
| executor への指示の文（`cli:src/exec/run/agent.ts`）                                             | 上の行と同じ範囲を書く。project は plan の `project_id` から決める                                                                                        |
| 成果物の移動（`cli:src/deliverable/trash.ts`、`cli:src/deliverable/deliverable.ts`）             | `<base_path>/trash/` へ移せる。`base_path` が `docs/<locale>/projects/` の下なら `docs/<locale>/product/` の文書も移せる                                  |
| 参照の書き換え（`cli:src/register/core.ts`、`cli:src/register/renumber.ts`）                     | `docs/ja` に加え、設定のどれかの project が `docs/<locale>/projects/` の下にあれば `docs/<locale>`、ほかの場所ならその `base_path` の下も書き換える       |
| 文書サイトの project のメニュー（`cli:packages/docs-site/.vitepress/` の `project-nav.ts` など） | `docs/ja/projects/` の下に加え、`docs/` の下の `base_path` にある project も出す。project の文書だけのサイトでは、ページの無い置き場の project を出さない |

- `docs/ja/projects/` に置いた project だけの設定、設定が無い・読めないとき、`base_path` がリポジトリの最上位や外を指すときは、今までどおりである。executor への指示の文も同じ文字列になる。
- `cli:src/init/init.ts` は変えていない。

### 5.2. テスト

直す前に、足したテストのうち 17 件が落ちた（`grade` 4 件、`exec` 4 件、`deliverable trash` 2 件、`register` 3 件、文書サイト 4 件）。直した後はすべて通った。今までの動きを守る確かめは、直す前から通っている。

- `cli:tests/src/grade/references-base-path.test.ts`（新規）
- `cli:tests/src/exec/project-base-path-applicability.test.ts`（新規）
- `cli:tests/packages/docs-site/local-projects.test.ts`（新規）
- `cli:tests/src/deliverable/trash.integration.test.ts`
- `cli:tests/src/register/register.test.ts`

`cli:tests/packages/docs-site/project-nav.test.ts` は、`buildProjectNavItem` の入力の変更（`localProjectIds` から `localProjects`）に合わせただけである。

### 5.3. 文書

次の 4 組を日英とも直し、英語版の `translated_from` を更新した。`index stale-translations --strict` は、466 件のうち古い翻訳が 0 件だった。

- `specdojo-config-reference.md`: `base_path` から project を見つける処理に、今回の範囲を足した。
- `command-reference-grade.md`: 書き方の標準を探す順を直した。
- `id-and-file-naming-standard.md`: `trash/` の置き場所を足した。
- `register-operation-guide.md`: 参照を書き換える範囲の参照先を足した。

### 5.4. 範囲の外で見つけたもの

どれも直していない。

- `cli:docs/ja/specdojo/exec-templates/xp-common-conventions-template.md` と英語版は、`catalog validate` の適用条件とリンクの ID の説明で `docs/ja/projects/` を示す。`docs/en` の project の plan では、executor への指示の文と食い違う。
- 文書サイトの英語の上のメニュー（`cli:packages/docs-site/.vitepress/config.mts` の `locales.en`）には、もともと project の入口が無い。`docs/en` の project は日本語のメニューにだけ出る。足すと `docs/ja` だけの利用者のサイトも変わりうるため、判断が要る。
- 保護された設定の案: `cli:lefthook.yml` の 3 つの glob と、`cli:templates/claude/settings.review.json`・`cli:templates/claude/agents/claude-executor.md`・`cli:templates/opencode/agents/opencode-executor.md` の `docs/ja/projects/` を `docs/*/projects/` に広げる。`claude-executor.md` のほかは [[prj-0001:pjr-8b9e-project-base-path-locale]] の残課題と同じである。

### 5.5. CHANGELOG に書く事項

- 区分: Fixed
- 文案: `docs/ja/projects/` の外（`docs/en/projects/<project-id>` など）に置いた project で、採点者に渡す参考の型と書き方の標準、`exec run` の検証の適用範囲、`deliverable trash`、`register renumber`・`register update --topic` の参照の書き換え、文書サイトのメニューが `docs/ja` だけを見ていたのを直しました。設定の `base_path` から探します。

### 5.6. 残課題

- 全件のテストと lint は親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。
- 「範囲の外で見つけたもの」を起票するかは、indie が決める。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-8b9e-project-base-path-locale]]
