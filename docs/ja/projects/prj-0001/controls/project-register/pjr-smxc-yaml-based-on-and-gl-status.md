---
specdojo:
  id: prj-0001:pjr-smxc-yaml-based-on-and-gl-status
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-29T06:46:41Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-29T09:10:25Z"
  conclusion: YAML の文書の based_on を Markdown と同じ範囲で検査し、用語集の status を必須にした。同梱の文書と宣言したリポジトリの文書も解決できる。
---

# PJR-SMXC YAML の参照先の検査と用語集の status の必須化をエラーで入れる

## 1. 概要

独立した YAML の文書の based_on も Markdown と同じ範囲で検査してエラーにし、用語集の schema で status を必須にする。どちらも v1 のまま 0.23.0 で入れ、移行の注意とお知らせを書く。

## 2. 入力

- indie の決定（2026-12-29）。警告ではなくエラーにする。schema は v1 のまま変える。根拠の決まりは、schema の版の標準に足す「1.0 までの決まり」（同時に起票した確定の項目で足す）である。
- catalog validate の `based_on` の検査は、今は Markdown の Frontmatter だけを読む。ルートにメタ情報を持つ YAML と、`x-spec-meta` に持つ YAML の両方を読む。範囲の決まりは Markdown と同じにし、直し方（カタログの `depends_on` へ足すもの）をエラーに出す。
- 用語集の schema は `cli:docs/specdojo/schemas/v1/gl.schema.yaml` にある。`status` の無い用語集は、1 行を足せば直る。
- 移行のお知らせは `cli:templates/notices/` に足す。用語集は `status` の無いものだけに出るのが望ましいが、条件で書けなければ用語集があることを条件にし、手順で確かめさせる。

## 3. 完了条件

- 範囲の外を指す YAML の based_on で catalog validate がエラーになり、文書・参照先・直し方が出る。範囲の内側では通る
- `status` の無い用語集が schema の検査でエラーになり、同梱の用語集はすべて通る
- 移行のお知らせがあり、対象と直し方が分かる。変更履歴の「移行の注意」に書く文案が対応結果にある
- ドキュメントメタ情報標準の、検査の範囲の説明が日英とも実装に合う
- 上の検査のテストがある。検査とテストは親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

2 回目（2026-12-29 に追加）:

- `based_on` に書いた `specdojo:` の文書（ガイド・標準・リファレンス・型）が、手元の `docs/` に無くても、導入した package に同梱されていれば解決できる。宣言したプロダクトリポジトリにある文書も解決できる。Markdown と YAML で同じ
- package にもプロダクトリポジトリにも無い ID は、今までどおり「解決できません」のエラーになる
- 上の 3 通り（同梱・プロダクトリポジトリ・存在しない）のテストがある

## 4. 作業内容

| No  | 作業                                                                                                                                    | 担当 | 状態 | メモ                                                                                                                                                 |
| --- | --------------------------------------------------------------------------------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `cli:src/catalog/` と `cli:docs/specdojo/schemas/v1/gl.schema.yaml` を直す                                                              | DEV  | done | 検査のテストも足した                                                                                                                                 |
| 2   | `cli:templates/notices/` と `cli:docs/ja/specdojo/standards/document-metadata-standard.md`、英語版を直す                                | DEV  | done | お知らせ 2 件。用語集の rulebook とセットアップのリファレンスも合わせた                                                                              |
| 3   | 手元の 3 つのプロジェクトで検査を流し、違反の件数を数える                                                                               | PM   | done | prj-0001 は実際の違反 3 件（ifx-cmd の 2 文書。0.23.0 に上げる前にカタログを直す）と誤検知 3 件。prj-0002 はカタログ無し。status の無い用語集は 0 件 |
| 4   | catalog validate の知っている ID に、同梱の文書とプロダクトリポジトリの文書を足す（cli:src/catalog/catalog.ts、cli:tests/src/catalog/） | DEV  | done | 知っている ID の収集は `cli:src/catalog/known-document-ids.ts` に置いた。テストも足した                                                              |

## 5. 対応結果

### 5.1. 実施内容

- `catalog validate` が、YAML の文書（`.yaml`・`.yml`）のルートか `x-spec-meta` の `based_on` を、Markdown と同じ決まりで検査するようにした。エラーの文も Markdown と同じで、項目の `local_id`・参照先・カタログの `depends_on` へ足すものを示す（`cli:src/catalog/build-references.ts`）。
- 構文の誤りで読めない YAML は、`based_on` を検査できないことを警告する。構文そのものは schema の検査が見つける。
- 用語集の schema で、文書の `status` を必須にした（`cli:docs/specdojo/schemas/v1/gl.schema.yaml`）。同梱の用語集にはすべて `status` があり、直すものは無かった。
- 移行のお知らせ `glossary-status-required-0-23` と `yaml-based-on-check-0-23` を足した。セットアップのリファレンスのお知らせの一覧も日英で足した。
- ドキュメントメタ情報標準の検査の範囲の説明を、日英で実装に合わせた。用語集の rulebook の「`status` は schema の `required` に含まれない」の文は、実装と食い違うため日英で消した。
- テストは `cli:tests/src/catalog/based-on.test.ts`・`cli:tests/src/notice/notice.test.ts`・`cli:tests/docs/specdojo/schemas/gl-schema.test.ts` に足した。実行は親の検証に任せた。

2 回目:

- `based_on` の ID を、プロジェクトリポジトリの `docs/`、導入した package に同梱の文書、宣言したプロダクトリポジトリの `docs/` の順に探すようにした。Markdown と YAML で同じ（`cli:src/catalog/known-document-ids.ts`・`cli:src/catalog/catalog.ts`・`cli:src/catalog/build-references.ts`）。どこにも無い ID は、今までどおり「解決できません」のエラーになる。
- 同梱の文書は、日英の `docs/<locale>/specdojo/` にある `specdojo:` の ID だけを対象にし、配布しない `trash` は除いた。
- package とプロダクトリポジトリは、手前の探し先に無い ID が出たときだけ読む。自分の文書だけを指すプロジェクトは、ほかのリポジトリの ID の重複などの影響を受けない。
- 3 通り（同梱・プロダクトリポジトリ・存在しない）のテストを、Markdown と YAML の両方で `cli:tests/src/catalog/known-document-ids.test.ts` に足した。
- ドキュメントメタ情報標準に ID の探し先を日英で足した。

### 5.2. 変更履歴の「移行の注意」の文案

- 用語集（`type: glossary` の YAML）は、文書の `status` が必須になりました。`status` の無い用語集は schema の検査でエラーになります。ルートに `status: draft`（人が確定した用語集は `ready`）を 1 行足してください。用語ごとの `status` とは別の項目です。`status` の無い用語集がリポジトリにあると、移行のお知らせ `glossary-status-required-0-23` が `doctor` と `notice list` に出ます（PJR-SMXC）。
- `catalog validate` が、YAML の文書（ルートか `x-spec-meta` にメタ情報を持つもの）の `based_on` も、Markdown と同じ範囲で検査してエラーにするようになりました。版を上げたら `npx specdojo catalog validate --project <project-id>` を流し、範囲の外と出たものは、エラーが示す `local_id` をカタログのその項目の `depends_on` に足してください。足すと依存が循環するときは、`based_on` から外します。解決できない ID と、自分自身を指す ID もエラーになります。SpecDojo に同梱の文書（`specdojo:` の ID）と、`repos` に宣言して手元にあるリポジトリの文書は、プロジェクトの `docs/` に無くても解決できます（Markdown も同じ）。対象になりうるリポジトリには、移行のお知らせ `yaml-based-on-check-0-23` が出ます（PJR-SMXC）。

### 5.3. 申し送り

- `yaml-based-on-check-0-23` は、範囲の外を指すかを条件で書けないため、カタログがあり、空でない `based_on` を持つ YAML が `docs/` の下にあれば出る。違反が無いプロジェクトにも、起票するまで出る。
- お知らせの判定は、お知らせを流すリポジトリだけを見る。プロダクトリポジトリの用語集は、手順で確かめる。
- prj-0001 の実際の違反 3 件（ifx-cmd の 2 文書）は残っている。残したまま 0.23.0 に上げると commit が `catalog validate` で止まるため、上げる前にカタログを直す。
- 2 回目の後に prj-0001 で検査を流し直し、誤検知 3 件が消えたかを PM が確かめる。executor は、開発版の `catalog validate` の実行に承認が要り、流せなかった。
- 宣言したプロダクトリポジトリが手元に無いと、そこにしか無い ID は「解決できません」のエラーになる。
- 日本語版の用語集の rulebook とドキュメントメタ情報標準は、`status: ready` のまま変えた。確定の扱いを変えるかは人が決める。
- `cli:docs/en/specdojo/guides/exec-config-guide.md` は、この作業の前から翻訳元より古い（`index stale-translations`）。範囲の外なので変えていない。
- `CHANGELOG.md` は変えていない。5.2 の文案は、公開の準備で写す。

オーケストレーターが 2 回目の版で prj-0001 の検査を流し直した（2026-12-29）。同梱のガイドを指す誤検知 3 件は消え、実際の違反 3 件だけが残った。違反は、このリポジトリを 0.23.0 に上げる前にカタログで直す。

## 6. 関連ドキュメント

- [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]
- [[specdojo:schema-versioning-standard|Schema 版管理標準]]
- [[specdojo:gl-rulebook|用語集（Glossary）作成ルール]]
- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
