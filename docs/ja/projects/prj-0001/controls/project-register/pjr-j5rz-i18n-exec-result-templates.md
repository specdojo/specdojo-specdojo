---
specdojo:
  id: prj-0001:pjr-j5rz-i18n-exec-result-templates
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-23T13:00:08Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-23T17:30:40Z"
  conclusion: レビューと結果の指示書 19 件が英語でそろい、英語の設定で使われる
  derived_from:
    - PJR-CYHR
  depends_on:
    - PJR-3FVP
---

# PJR-J5RZ agent のレビューと結果の指示書（review・result の雛形）を英訳する

## 1. 概要

exec の review と result の雛形、レビューの観点の一覧を英訳する

## 2. 入力

- 2026-12-23 に indie が、0.19.3 を出さずに 0.20.0 を目指し、agent への指示書も 0.20.0 で英語にすることを承認した

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 19 件の英語版が下のパスにある。原文は cli の日本語版の同じファイル名で、`id` があれば原文と同じにする。
  - `cli:docs/en/specdojo/exec-templates/xer-condense-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-cross-deliverable-dedup-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-human-bootstrap-finalize-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-human-draft-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-human-finalize-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-common-conventions-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-freeform-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-fully-guided-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-job-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-recipe-guided-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-recipe-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-register-post-run-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-retrofit-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-rulebook-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-sample-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-template-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrr-template.md`
- レビューの観点の既定の一覧（pm-review-viewpoints.yaml）の英語版が、先の項目が決めた場所にある。観点の ID・重み・種別の値は原文と同じである。
- 見出しは、先の項目（agent への指示書の言語を選べるようにする）がコードに置いた見出しの対応の表と同じ語である。差し込みの目印は、数も綴りも原文と同じである。
- `output_locale` を `en` にして review の plan と result を作るテストが通り、日本語の指示が残らない。
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従い、先に訳した英語版の文書と同じ語を使う。規則の強さ・条件・例外・数値・範囲が原文と同じである。英語だけで読んで意味が通る。
- 人が読む文・表・説明・コメントに日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で対応結果に一覧にする。
- 日本語の原文 `cli:docs/ja/` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。

## 4. 作業内容

| No  | 作業                              | 担当 | 状態 | メモ                                                       |
| --- | --------------------------------- | ---- | ---- | ---------------------------------------------------------- |
| 1   | 英訳する                          | DEV  | done | 16 件を新しく訳した。3 件と観点の一覧は英訳済みだった      |
| 2   | review と result を作って確かめる | DEV  | done | `output_locale: en` で作るテストを足し、通ることを確かめた |

## 5. 対応結果

### 5.1. 実施内容

- 完了条件の 19 件のうち、`cli:docs/en/specdojo/exec-templates/` に無かった 16 件を訳した。`xer-template.md`・`xrr-template.md`・`xrp-register-post-run-template.md` の 3 件は PJR-3FVP で英訳済みだったため、変えていない。
- 観点の一覧の英語版は、PJR-3FVP が `cli:docs/en/specdojo/defaults/pm-review-viewpoints.yaml` に置いたものをそのまま使う。この英語版は ID・題・確認の文だけを持ち、重み・種別などの判定の設定は日本語版だけが正本である。ID がそろっていることは既存のテストで確かめた。
- 雛形の原文に frontmatter の `id` は無いため、英語版にも書いていない。
- 差し込みの目印と wikilink の ID は、ファイルごとの出現回数まで原文と同じである。見出しは `cli:src/shared/document-headings.ts` の表と同じである。英語版に日本語は残っていない。

### 5.2. コードの修正

`output_locale: en` で review の plan を作ると、評価対象が無いときなどの理由の文だけが日本語で入っていた。鮮度を調べる関数に言語を渡していなかったためで、`cli:src/exec/plans-core.ts` と `cli:src/exec/review-kata.ts` の 2 か所で渡すようにした。

### 5.3. 確認

- `cli:tests/src/exec/plan-output-locale.test.ts` に、review の plan（標準・8 種の approach・job run）と、専用の雛形を使う result 5 種を英語で作るテストを足した。関係する単体テスト 9 ファイル 276 件が通った。
- 英語版の雛形の Prettier と markdownlint が通った。型検査・lint・全件のテストは親の検証に任せる。

### 5.4. 用語集に無い語

| 原文               | 訳                        |
| ------------------ | ------------------------- |
| 鮮度               | freshness                 |
| 改善指示           | improvement instructions  |
| 評価対象           | grade subject             |
| 受入観点           | acceptance viewpoint      |
| 差し戻し           | send back                 |
| 再計画             | replanning                |
| 磨き込み           | polishing                 |
| 対応記録（実装と） | record that maps, mapping |
| 乖離               | divergence                |
| 雛形（成果物の）   | scaffold                  |

### 5.5. 申し送り

- 「評価結果」は用語集では evaluation record だが、見出しの表と英訳済みの雛形が grade result を使うため、grade result にそろえた。英語版の `review-guide.md` は evaluation record を使い、review result の章の名前も雛形と異なる。どちらかへそろえるかの判断が要る。
- CHANGELOG に書く事項: review の plan・review と人の作業の result の雛形を英語でも用意し、`output_locale: en` で使うようにした。英語の review の plan に、評価結果の鮮度の理由が日本語で入る不具合を直した。

## 6. 関連ドキュメント

- 訳し方の決まり: [[specdojo:translation-standard|翻訳標準]]
- review の使い方: [[specdojo:review-guide|レビューガイド]]
