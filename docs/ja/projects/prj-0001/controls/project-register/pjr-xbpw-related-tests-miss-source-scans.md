---
specdojo:
  id: prj-0001:pjr-xbpw-related-tests-miss-source-scans
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-22T14:20:39Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T16:52:17Z"
  conclusion: 親の検証の関係するテストの選択が、ディレクトリを走査して規則を確かめるテストをコードから見分けて選ぶ
  derived_from:
    - PJR-3WFM
---

# PJR-XBPW 親の検証の関係するテストの選択が、ソースの全体を読む検査を選ばない

## 1. 課題内容

related: true の親の検証は import でつながるテストだけを流すため、src をファイルとして読んで規則を確かめる検査（git-environment-isolation など）が選ばれず、違反が develop に入る。PJR-3WFM で起きた

## 2. 入力

- 2026-12-22 の PJR-3WFM で、親の検証は通ったが、0.19.2 のリリース前の全件のテストで git-environment-isolation.test.ts が落ちた

## 3. 影響範囲

| 観点         | 影響                                                                       |
| ------------ | -------------------------------------------------------------------------- |
| スコープ     | `related: true` を付けた親の検証（`test-unit`・`test-integration`）        |
| スケジュール | 違反がリリースの前の全件のテストまで見つからず、直しがリリースの直前になる |
| コスト       | 選ぶテストが増えるため、親の検証の時間がわずかに延びる                     |
| 品質         | ソースの全体に課した規則の違反が、検証を通って develop に入る              |
| 関係者       | SpecDojo の開発者と、`related: true` を使う利用リポジトリ                  |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                          |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | 関係の判定（`cli:src/exec/related-tests.ts`）が、相対 import と子プロセスで起動するファイルのパスだけを辿り、ディレクトリを走査して読む検査を依存と見なさない |
| 対応策   | ソースの全体を読む検査を見分け、走査する範囲のファイルが変わったときに選ぶ                                                                                    |
| 依存事項 | なし                                                                                                                                                          |
| 完了条件 | 下の箇条書きのとおり                                                                                                                                          |

完了条件は次のとおりとする。

- `related: true` の検証で、`src/` の `.ts` を変えたとき、`src/` をファイルとして走査する検査（`tests/src/shared/git-environment-isolation.test.ts` など）が選ばれる。PJR-3WFM と同じ形の変更で選ばれることをテストで確かめている。
- `tests/` の中で、ソースや文書を走査して規則を確かめる検査を洗い出し、直した後に選ばれるかを 1 件ずつ対応結果の表に書く。
- 見分け方は、検査を書いた人が印を付け忘れても見逃しにくい方法を選ぶ。自動の判定・テストのファイルでの宣言・設定での指定のどれか、または組み合わせとし、選んだ理由と、見逃しうる場合を対応結果に書く。
- テスト用の一時ディレクトリだけを読むテストまで、広く選ばない。代表の変更 3 件以上で、選ばれるテストの件数の前後を対応結果に書き、全件に近くならないことを示す。
- 判断できないときは、今までどおり全件に戻す。`related` を書かない利用者の動きは変わらない。
- 選んだ理由が、検証の evidence の `test_selection` から分かる。exec の設定ガイドの「変更に応じた検証の選び方」が、直した後の動きと合っている。
- 動きを変える所には再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- 日本語の文書を変えたら、同じ箇所の英語版（`docs/en/` の対応する文書）も訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。訳を直さずにハッシュだけを合わせない。
- 公開済みの版の変更履歴は変えない。`CHANGELOG.md` も変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（影響が無ければ「なし」）。
- 保護された設定（`package.json`・`lefthook.yml`・`.specdojo/`・`.agents/` など）の変更が要るときは、書き換えずに、案を個票の対応結果と報告の `handoff` に書く。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストと `docs:build` は executor が流さず、報告の validations にも載せない。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 5. 対応結果

`related: true` の選択が、ディレクトリを走査して規則を確かめるテストをコードから見分け、走査する範囲のファイルが変わったときに選ぶようにした。PJR-3WFM と同じ変更（`src/shared/git.ts` と `tests/src/shared/git.test.ts`）で `git-environment-isolation.test.ts` が選ばれる。

### 5.1. 変更したファイル

| ファイル                                                                        | 内容                                                                 |
| ------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `cli:src/exec/source-scans.ts`（新規）                                          | テストのコードから、走査するディレクトリを見分ける                   |
| `cli:src/exec/related-tests.ts`                                                 | 走査するテストを選択に加え、`reason` にテスト名とディレクトリを書く  |
| `cli:tests/src/exec/source-scans.test.ts`（新規）                               | 見分け方の単体テスト（一時ディレクトリだけのテストを選ばない例も）   |
| `cli:tests/src/exec/related-tests.test.ts`                                      | PJR-3WFM と同じ形の再現、範囲外の変更、全件へ戻る場合、補助の走査    |
| `cli:tests/repo/related-tests-selection.test.ts`（新規）                        | このリポジトリの実物のテストで、選ばれることと件数の増え方を確かめる |
| `cli:docs/ja/specdojo/guides/exec-config-guide.md` と `docs/en/` の対応する文書 | 「変更に応じた検証の選び方」に、見分け方と見分けられない走査を書く   |

### 5.2. 見分け方と選んだ理由

自動の判定にした。テストでの宣言と設定での指定は、書き忘れた検査が今回と同じく黙って漏れるため選ばなかった。

- テストと、それが読み込む `tests/` 配下の補助に、ディレクトリを列挙する呼び出しがあり、実リポジトリを起点にしているものを走査とみなす。実リポジトリを渡して（または既定の起点のまま）呼ぶ関数が、読み込んだモジュールの中で列挙する場合も含める。
- 範囲は、コードに書かれた実在のディレクトリとする。読み取れなければリポジトリの全体とみなし、選びすぎる側に倒す。
- 走査するテストだけが当たった変更は、今までどおり全件に戻す。走査が当たったことで、全件だった変更が絞られることはない。
- `related` を書かない検証は、この処理を通らない。

見逃しうる場合は次のとおり。残りは夜間とリリースの前の全件のテストで見つける。

- 子プロセスのコマンドやツールの中だけで行う走査。
- 読み込んだ関数が、さらに別のモジュールに任せて行う走査。
- `require` や別名を通して呼ぶ関数の走査。
- 範囲の一部だけがコードに書かれ、残りが実行時に決まる走査。

### 5.3. 走査する検査の洗い出し

`tests/` を、列挙の呼び出し・実リポジトリの起点・読み込む関数の 3 点で調べた。「固定」は、`related-tests-selection.test.ts` で選ばれることを確かめているもの。「一覧」は、同じ判定の出力で範囲を確かめたもの。

| 検査                                                                  | 走査する範囲                                | 直した後                                                                                    |
| --------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `tests/src/shared/git-environment-isolation.test.ts`                  | `src`・`tests`・`tools`                     | 選ばれる（固定）                                                                            |
| `tests/src/shared/message-catalogs.test.ts`                           | `src`                                       | 選ばれる（固定）                                                                            |
| `tests/tools/check-japanese-literals.test.ts`                         | `src`                                       | 選ばれる（固定）                                                                            |
| `tests/repo/project-docs-boundary.test.ts`                            | `tests`                                     | 選ばれる（固定）                                                                            |
| `tests/repo/related-tests-selection.test.ts`                          | `tests` と、そこから辿るコード              | 選ばれる（固定）                                                                            |
| `tests/docs/specdojo/english-docs-japanese.test.ts`                   | `docs/en`                                   | 選ばれる（固定）                                                                            |
| `tests/docs/specdojo/translations.test.ts`                            | `docs/en`・`docs/ja/product`                | 選ばれる（固定）                                                                            |
| `tests/docs/specdojo/shipped-doc-links.test.ts`                       | `docs`                                      | 選ばれる（固定）                                                                            |
| `tests/packages/docs-site/sidebar-config.test.ts`                     | `docs`                                      | 選ばれる（固定）                                                                            |
| `tests/packages/docs-site/sidebar-kata.test.ts`                       | `docs`                                      | 選ばれる（固定）                                                                            |
| `tests/src/catalog/catalog-sizes.test.ts`                             | `docs/ja/specdojo/templates`                | 選ばれる（固定）                                                                            |
| `tests/src/catalog/english-templates.test.ts`                         | `docs`                                      | 選ばれる（固定）                                                                            |
| `tests/src/catalog/scaffold.test.ts`                                  | `docs/ja/specdojo/templates`                | 選ばれる（固定）                                                                            |
| `tests/src/catalog/template-catalog-viewpoints.test.ts`               | `docs/ja/specdojo/templates`                | 選ばれる（固定）                                                                            |
| `tests/src/register/register.test.ts`                                 | `docs/ja/specdojo/templates`                | 選ばれる（固定）                                                                            |
| `tests/src/shared/document-headings.test.ts`                          | `docs`                                      | 選ばれる（固定）                                                                            |
| `tests/src/exec/review-template-table.test.ts`                        | `docs/ja/specdojo/exec-templates`           | 選ばれる（固定）                                                                            |
| `tests/src/exec/shared.test.ts`                                       | `docs`                                      | 選ばれる（固定）                                                                            |
| `tests/src/docs/yaml-pages.test.ts`                                   | `docs/ja/specdojo/samples`                  | 選ばれる（固定）                                                                            |
| `tests/src/test-docs/cbt/samples.test.ts`                             | `docs/ja/specdojo/samples`                  | 選ばれる（固定）                                                                            |
| `tests/templates/skill-descriptions.test.ts`                          | `templates` の skill                        | 選ばれる（固定）                                                                            |
| `tests/tools/validate-orchestrator-sync.test.ts`                      | `.agents/skills`・`templates` の skill など | 選ばれる（固定）                                                                            |
| `tests/repo/package-distribution.integration.test.ts`                 | `docs`・`src`                               | 選ばれる（固定）                                                                            |
| `tests/packages/update/notices.test.ts`                               | `templates`                                 | 選ばれる（一覧）                                                                            |
| `tests/src/notice/notice.test.ts`                                     | `templates`                                 | 選ばれる（一覧）                                                                            |
| `tests/src/docs/viewpoint-document-kinds-check.test.ts`               | `docs/ja/specdojo/rulebooks`                | 選ばれる（一覧）                                                                            |
| `tests/docs/specdojo/schemas/` の `dct`・`pm-members`・`sch-strategy` | `docs/specdojo/schemas`                     | `docs/specdojo/**` の変更は従来から全件                                                     |
| `tests/src/docs/yaml-tables.test.ts`                                  | `tests/fixtures/yaml-pages`                 | `tests/fixtures/**` の変更は従来から全件                                                    |
| `tests/packages/docs-lint/yaml-deliverable-type.test.ts`              | `docs/ja/specdojo/rulebooks`                | 選ばれない（`require` した関数の走査）。`docs/ja/specdojo/**` の変更では `test-docs` が流す |

`tests/tools/check-src-imports-in-dependencies.test.ts` など、走査するツールを一時ディレクトリだけで試すテストは、規則の検査ではないため表に入れていない。

### 5.4. 選ばれる件数の前後

| 変更                                                    | 単体（全 447 件） | 統合（全 138 件） |
| ------------------------------------------------------- | ----------------- | ----------------- |
| `src/shared/git.ts` とそのテスト（PJR-3WFM と同じ変更） | 318 → 322         | 126 → 127         |
| `src/exec/related-tests.ts`                             | 106 → 111         | 84 → 88           |
| `src/docs/yaml-pages.ts`                                | 76 → 81           | 67 → 74           |
| `src/notice/notice.ts`                                  | 27 → 32           | 43 → 49           |
| `tools/lint-changed.mjs`                                | 1 → 6             | 1 → 5             |
| `src/catalog/scaffold.ts` と日本語のテンプレート        | 180 → 193         | 103 → 109         |
| `src/notice/notice.ts` と英語のガイド                   | 27 → 47           | 43 → 51           |

増えるのは全件の 6% 以下で、`related-tests-selection.test.ts` が 10% 未満であることを確かめ続ける。判定を広い側に倒しているため、走査しないのに選ばれるテストが少数ある（`tests/src/exec/parent-validation-output.integration.test.ts` など）。

### 5.5. 確認結果

- 再現のテスト: 組み込む前は `related-tests.test.ts` の「selects a scan of src/ for a change it does not import, as in PJR-3WFM」と「attributes a scan in a test helper to the tests that import it」の 2 件が落ち、組み込んだ後は通った。
- 関係する単体テスト 17 ファイル 305 件、整形、変えた範囲の型検査と lint（エラー 0 件）が通った。
- `index stale-translations` は古い翻訳 0 件。英語版は同じ箇所を訳し直し、`translated_from` を更新した。
- 全件のテストは親の検証、`docs:build` は統合の後にオーケストレーターが確かめる。

### 5.6. CHANGELOG に書く事項

- 区分: 修正
- 行の文案: 親の検証の `related: true` が、`src/` や文書のディレクトリを走査して規則を確かめるテストを選ばず、違反を見逃すことがあった問題を直した。走査する範囲のファイルを変えると選ばれ、選んだ理由は evidence の `test_selection` に残る（PJR-XBPW）。

### 5.7. 残課題

- 保護された設定の変更の案（反映は利用者の判断）: `.specdojo/exec-defaults.yaml` の `cli` の `test-docs` は `paths` に `docs/en/specdojo/**` が無く、英語の文書だけを変えた run では `translations.test.ts` が流れない。`paths` に `docs/en/specdojo/**` を足す。`english-docs-japanese.test.ts` は `vitest.docs.config.ts` の一覧にも無いため、流すなら一覧にも足す。

## 6. 関連ドキュメント

- [[specdojo:exec-config-guide|exec設定ガイド]]
- [[specdojo:exec-operation-guide|exec運用ガイド]]
- [[prj-0001:pjr-3wfm-git-transient-failure-locale]]
- [[prj-0001:pjr-9x52-parent-validation-related-integration-tests]]
