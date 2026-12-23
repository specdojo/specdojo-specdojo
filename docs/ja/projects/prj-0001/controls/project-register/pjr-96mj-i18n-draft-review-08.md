---
specdojo:
  id: prj-0001:pjr-96mj-i18n-draft-review-08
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
  registered_at: "2026-12-22T22:42:06Z"
  completed_at: "2026-12-23T06:51:51Z"
  conclusion: 第 08 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-96MJ draft の英語版を別の agent がレビューする（第 8 組／18）

## 1. 概要

opus が訳した第 8 組の 15 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

## 3. 完了条件

第 8 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 15 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/rulebooks/cpd-mermaid-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/cxd-mermaid-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/dct-rulebook.md`
  - `cli:docs/en/specdojo/recipes/dmd-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/dmd-rulebook.md`
  - `cli:docs/en/specdojo/samples/dmd-sample.md`
  - `cli:docs/en/specdojo/templates/dmd-template.md`
  - `cli:docs/en/specdojo/rulebooks/dmd-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/dmd-index-sample.md`
  - `cli:docs/en/specdojo/rulebooks/dss-rulebook.md`
  - `cli:docs/en/specdojo/samples/dss-sample.md`
  - `cli:docs/en/specdojo/rulebooks/gl-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/ifx-api-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/ifx-cmd-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/ifx-msg-rulebook.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                               | 担当        | 状態 | メモ                                                                   |
| --- | ---------------------------------- | ----------- | ---- | ---------------------------------------------------------------------- |
| 1   | 15 件の原文照合                    | DEV (fable) | done | 文単位、表はセルごと、図・コードは訳した行ごとに照合                   |
| 2   | 英語だけの通読と直した差分の再照合 | DEV (fable) | done | 直した 37 か所を原文と照合し直した                                     |
| 3   | 訳し残し・章名・訳語の確認と記録   | DEV (fable) | done | 残した日本語の値、章名の照合、原文側の論点、決まりの案を対応結果に記録 |
| 4   | 整形・lint・構造の検査             | DEV (fable) | open | executor は cli 側の整形・lint・構造の検査を流せない。親の検証に任せる |

## 5. 対応結果

### 5.1. レビュー範囲

opus が訳した第 8 組の 15 件を fable がレビューした。runner のタスク用 worktree（cli）で作業し、ブランチの切り替えはしていない。

15 件の全文を原文と照合し、英語だけで通読し、直した差分を原文と照合し直した。数値・条件・例外・ID・コマンド・構造は原文のとおり保った。日本語の原文、翻訳標準、用語集、構造の検査、`CHANGELOG.md`、設定は変えていない。`status` と翻訳元の `source_hash`・`date` も変えていない。

次の表は cli の `docs/en/specdojo/` からの相対パス。読みやすさだけの直しの件数は、直した文・セルの数である。

| 対象                                | 照合・通読 | 読みやすさだけの直し | 意味・範囲・訳語の直し |
| ----------------------------------- | ---------- | -------------------- | ---------------------- |
| `rulebooks/cpd-mermaid-rulebook.md` | 済         | 1                    | 1                      |
| `rulebooks/cxd-mermaid-rulebook.md` | 済         | 1                    | 1                      |
| `rulebooks/dct-rulebook.md`         | 済         | 3                    | 4                      |
| `recipes/dmd-recipe.md`             | 済         | 3                    | 1                      |
| `rulebooks/dmd-rulebook.md`         | 済         | 3                    | 0                      |
| `samples/dmd-sample.md`             | 済         | 0                    | 0                      |
| `templates/dmd-template.md`         | 済         | 1                    | 0                      |
| `rulebooks/dmd-index-rulebook.md`   | 済         | 0                    | 0                      |
| `samples/dmd-index-sample.md`       | 済         | 1                    | 0                      |
| `rulebooks/dss-rulebook.md`         | 済         | 0                    | 0                      |
| `samples/dss-sample.md`             | 済         | 3                    | 0                      |
| `rulebooks/gl-rulebook.md`          | 済         | 0                    | 4                      |
| `rulebooks/ifx-api-rulebook.md`     | 済         | 3                    | 0                      |
| `rulebooks/ifx-cmd-rulebook.md`     | 済         | 4                    | 1                      |
| `rulebooks/ifx-msg-rulebook.md`     | 済         | 2                    | 0                      |

### 5.2. 意味・範囲・訳語の直し

次の表は直した箇所の抜粋であり、用語の別の正本ではない。強さ（必須・禁止・推奨・任意）の誤りは見つからなかった。

| 対象                      | 原文                                                                  | 直す前                                                                   | 直した訳                                                             | 種類     |
| ------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------ | -------------------------------------------------------------------- | -------- |
| `cpd-mermaid-rulebook.md` | 記法の型のため表を置きません。…本記法を重複記載しません               | this is a rulebook for notation … do not also write this notation there  | This is a kata for notation … do not also list this notation         | 訳語     |
| `cxd-mermaid-rulebook.md` | 同上                                                                  | 同上                                                                     | 同上                                                                 | 訳語     |
| `dct-rulebook.md`         | `local_id`: 成果物の論理名                                            | Local ID of the deliverable                                              | Logical name of the deliverable                                      | 意味     |
| `dct-rulebook.md`         | 成果物種別で分割する場合                                              | when you split by deliverable kind                                       | when you split by deliverable type                                   | 範囲     |
| `dct-rulebook.md`         | 主たるレビュー観点 ID                                                 | ID of the main viewpoint                                                 | ID of the main review viewpoint                                      | 抜け     |
| `dct-rulebook.md`         | プレースホルダは小文字を波括弧で囲み                                  | Enclose lowercase placeholders in curly brackets                         | Write placeholders as lowercase letters enclosed in curly brackets   | 範囲     |
| `dmd-recipe.md`           | 補足の欄には                                                          | In the notes column                                                      | In the additional information column                                 | 範囲     |
| `gl-rulebook.md`          | `type`: 成果物種別（固定）                                            | Deliverable kind (fixed)                                                 | Deliverable type (fixed)                                             | 訳語     |
| `gl-rulebook.md`          | 参照先の存在                                                          | the existence of the referenced terms                                    | the existence of what is referred to                                 | 足しすぎ |
| `gl-rulebook.md`          | 同じ概念の別名・従来表記                                              | other names and conventional notations                                   | other names and former notations                                     | 意味     |
| `gl-rulebook.md`          | 業務の利用者・確認者と用例・根拠を照合し                              | compare its use cases and basis with the users and verifiers             | check its usage examples and basis with the users and verifiers      | 意味     |
| `ifx-cmd-rulebook.md`     | `kind` は `コマンド` とし、`spec_ref` から…一意に解決できるようにする | Set … to `コマンド` (command), so that the ID … can be resolved uniquely | Set … to `コマンド` (command), and make the ID … uniquely resolvable | 条件     |

- `dct-rulebook.md` の「成果物種別」は、`work`・`control`・`generated` を取るキー `kind` と紛れるため type にした。
- `dmd-recipe.md` の「補足の欄」は、template の列名 `Conversion / additional information` に合わせた。`Notes` は別の表の列名である。
- `ifx-cmd-rulebook.md` は、並んだ 2 つの決まりを、目的の関係（so that）にしていた。

### 5.3. 残した日本語と、直さなかった判断

訳し残しはない。バッククォートの中の値として残っている日本語は次の 4 行で、どれも英語の説明が添えてある（翻訳標準の「訳さないもの」）。

- `gl-rulebook.md`: `title: 用語集（販売）`、`term: つけ` と `aliases: [ツケ, 掛け売り]`、`term: 売掛債権取引`
- `ifx-cmd-rulebook.md`: `interfaces[].kind` の値 `コマンド`

直さなかった判断は次のとおり。

| 対象                                      | 箇所                                                              | 判断                                                                                                               |
| ----------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `dmd-rulebook.md`・`dct-rulebook.md` ほか | `run_id隔離`・`管理計画` など、バッククォートの中の日本語の記入例 | 列挙値ではなく自由記述の例なので、訳したままにした。コード例の日本語の行を訳す扱いと同じにした                     |
| `dss-rulebook.md`・`dss-sample.md`        | 審査が要る変更 → a change that needs a review                     | 翻訳標準は `review` をレビューに限るが、英語版の PJR Rulebook が「審査・決定」を reviewed and decided と訳している |
| `dss-rulebook.md`・`dss-sample.md`        | 誤操作率 → error rate                                             | 操作性の指標として通る語であり、用語集に訳語がない                                                                 |
| `dss-sample.md`                           | 節目の「完了条件・証跡」 → Done criteria and evidence             | 検証の節目はタスクに近いので、翻訳標準の done criteria のままにした                                                |
| 各作成ルールの「共通の運用」              | 未決事項の引き継ぎ → carrying over unresolved matters             | 英語版の他の作成ルールと同じ言い回しである。直すなら全件を同時に直す                                               |

### 5.4. 章名と、英語版のない参照先

英語版のある参照先の章名は一致した。CPD Rulebook の “Judging verification and agreement”、CXD Rulebook の “Maintenance rules”、Document Metadata Standard の “Metadata of standalone YAML data files” と “Metadata template for generated files (`metadata_template`)” を照合した。同じ文書の中の章名と、template・sample の見出しと作成ルールの見出しの表も一致した。

次の参照先は、この worktree に英語版がない。ID は原文のまま保った。英語版ができた時に、表示名と章名を照合し直す。

| ID                                        | 参照する文書            | 照合し直す章名                                          |
| ----------------------------------------- | ----------------------- | ------------------------------------------------------- |
| `specdojo:command-reference-deliverables` | `dct-rulebook.md`       | “trace”、“catalog / deliverable”                        |
| `specdojo:mip-index-rulebook`             | `dmd-index-rulebook.md` | “Migrations that do not create downstream deliverables” |
| `specdojo:uis-rulebook`                   | `dss-rulebook.md`       | なし（表示名だけ）                                      |
| `specdojo:nfr-usability-rulebook`         | `dss-rulebook.md`       | なし（表示名だけ）                                      |
| `specdojo:uis-sample`                     | `dss-sample.md`         | なし（表示名だけ）                                      |
| `specdojo:pm-roles-sample`                | `dss-sample.md`         | なし（表示名だけ）                                      |

### 5.5. 原文の側の論点

原文は直していない。訳は原文のとおりにしてある。

| 場所                                                          | 論点                                                                                                                                                          |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dct-rulebook.md` の「全体方針」                              | `dct-index` の「共通ルール」を SSOT とするが、成果物カタログ（インデックス）作成ルールにその名前の章がない                                                    |
| `dmd-rulebook.md` と `dmd-index-rulebook.md` の H1            | どちらも「データ移行設計 作成ルール」で、英語版も同じ H1（Data Migration Design Rulebook）になる                                                              |
| `cpd-mermaid-rulebook.md`・`cxd-mermaid-rulebook.md`          | 「短い日本語で書く」「ノード ID は日本語でもよい」は言語に依る決まりである。英語版では例が英語の識別子になり、例が決まりを表さない                            |
| `dct-rulebook.md` の `name`、`dmd-rulebook.md` の H1 の決まり | 「業務ユーザーが理解できる日本語名」「対象名は日本語でよい」も同じく言語に依る                                                                                |
| `cpd-mermaid-rulebook.md`・`cxd-mermaid-rulebook.md`          | 「本記法を重複記載しません」は、`rulebook` に記法の型を並べないのか、成果物に記法を書き写さないのかが読み取れない。訳は C4 コンテナ図の記法の英語版に合わせた |

### 5.6. 翻訳標準・用語集に足す決まりの案

2 件以上の文書にあった同じ種類の誤りから、次を提案する。本項目では翻訳標準も用語集も変えていない。

- 「種別」は用語集のとおり type と訳し、kind はキー `kind` の値を指すときだけに使う（`dct-rulebook.md`・`gl-rulebook.md`）。
- 「記法の型のため表を置きません。…本記法を重複記載しません」は、記法の作成ルールに共通の文なので、訳を 1 つに決めて翻訳標準の言い回しの表に足す。「型」を rulebook と訳さない（`cpd-mermaid-rulebook.md`・`cxd-mermaid-rulebook.md`）。
- 検査の意味の「照合」（「`x-spec-meta` の照合は省略されない」）は check と訳す。用語集の compare は、2 つのものを比べるときに使う（`ifx-api-rulebook.md`・`ifx-msg-rulebook.md`）。
- 「〜の場合に限り、A が…選ぶ」を文頭の `Only when` で訳すと、主語と動詞の倒置が要る。主節を先に書き `only when` を後ろに置く形を例に足す（`ifx-api-rulebook.md`・`ifx-msg-rulebook.md`）。
- 「〜に留める」は `limit ... to` と訳す。`keep ... to` は意味が取りにくい（`dmd-rulebook.md`・`dmd-template.md`）。

### 5.7. 検証と申し送り

- cli 側の整形（Prettier）・Markdown lint・構造の検査（`translation-structure`、`cli:tests/docs/specdojo/translations.test.ts`）は、executor の環境で流せなかった。親の検証と orchestrator に任せる。
- Prettier を流せなかったので、幅が変わった表のセルは手で空白を合わせ、同じ表の行の長さがそろっていることを確かめた。commit の時の整形で差分が出たら、その結果を正とする。
- 見出し・表の行数と列数・コードブロック・wikilink・`translated_from` は変えていない。
- 一時ファイルは作っていない。
- 範囲の外で気づいたこと: 英語版の `rulebooks/dct-index-rulebook.md` の H1 は Deliverables Catalog Index Rulebook で、用語集の deliverable catalog（本項目の `dct-rulebook.md` は Deliverable Catalog）と単複が違う。直していない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|全件に使うレビュー手順案]]
- [[prj-0001:pjr-b5sk-i18n-draft-translate-08|draft の文書と型を英訳する（第 8 組／18）]]
- [[specdojo:translation-standard|翻訳標準]]
