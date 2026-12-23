---
specdojo:
  id: prj-0001:pjr-wv5c-i18n-draft-review-14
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
  registered_at: "2026-12-22T22:42:37Z"
  completed_at: "2026-12-23T06:55:28Z"
  conclusion: 第 14 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-WV5C draft の英語版を別の agent がレビューする（第 14 組／18）

## 1. 概要

opus が訳した第 14 組の 2 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

## 3. 完了条件

第 14 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 2 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/references/command-reference-deliverables.md`
  - `cli:docs/en/specdojo/references/command-reference-grade.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                       | 担当 | 状態 | メモ                                                                   |
| --- | ---------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------- |
| 1   | 2 件を原文と 1 文ずつ（表はセル、コードは訳した行）照合    | DEV  | done | 2 件とも全文を照合した                                                 |
| 2   | 英語だけで通読して直し、直した差分を原文と照合し直す       | DEV  | done | 直した箇所は「対応結果」の表と件数のとおり                             |
| 3   | 日本語の残り・章の名前・訳語（用語集・翻訳標準）を確かめる | DEV  | done | 「評価結果」の訳語と、設定例の文面を直した                             |
| 4   | 決まりの案と原文の側の食い違いを書く                       | DEV  | done | 「決まりの案」「原文の側の食い違い」に記載                             |
| 5   | 整形と、構造の検査・lint                                   | DEV  | done | Prettier の確認は 2 件とも通った。構造の検査と lint は親の検証に任せた |

## 5. 対応結果

### 5.1. 実施範囲

完了条件の 2 件について、日本語の原文と英語版の全文を 1 文ずつ（表はセルごと、コードブロックは訳した行ごとに）照合し、続けて英語だけで通読した。直した箇所は原文と照合し直した。2 件とも変更した。日本語の原文、翻訳標準、用語集、構造の検査、`CHANGELOG.md`、保護された設定、範囲の外の文書は変えていない。一時ファイルは作っていない。

以下のパスは `cli:docs/en/specdojo/references/` からの相対パスである。

| 文書                                | 日本語の行数 | 英語の行数 |
| ----------------------------------- | ------------ | ---------- |
| `command-reference-deliverables.md` | 811          | 813        |
| `command-reference-grade.md`        | 375          | 377        |

### 5.2. 意味・強さ・範囲の誤り

| 文書                                | 原文（場所・抜粋）                                                                         | 直す前                                                                                             | 直した訳                                                                                                 | 種類                                                             |
| ----------------------------------- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `command-reference-grade.md`        | grade run 別の run は引き続き busy になり                                                  | Another run is still busy                                                                          | Another run is still refused as busy                                                                     | 主体（後から来た run が断られることが読めなかった）              |
| `command-reference-grade.md`        | 評価の実行と再開 今回の stage を外して                                                     | this stage is unstaged                                                                             | what was staged this time is unstaged                                                                    | 意味（pipeline の段と読めた）                                    |
| `command-reference-grade.md`        | 評価の実行と再開 Schedule の review 前の grade（2 箇所）                                   | The grade before the review of the Schedule                                                        | The grade that a Schedule runs before review                                                             | 範囲（Schedule そのもののレビューと読めた）                      |
| `command-reference-grade.md`        | grade plan （agent は）新しい finding の `message` に引き下げの根拠を含めます。…検出します | include the basis … in `message` of a new finding. … evaluate each viewpoint … and also detect …   | the agent includes the basis … the agent evaluates each viewpoint … and also detects …                   | 主体（agent の動きが、読み手への指示になっていた）               |
| `command-reference-grade.md`        | grade plan 実例の表現や欠点を機械的に転用せず…内容を推測せず異常終了します                 | Do not mechanically carry over … If the necessary materials cannot be read, end abnormally …       | The executor does not mechanically carry over … the executor ends abnormally …                           | 主体（同上。executor の動き）                                    |
| `command-reference-grade.md`        | grade plan 判定根拠と新しい finding の `message` は日本語で記述し                          | Write the basis for the judgment and `message` of new findings in Japanese                         | The executor writes the basis for the judgment and `message` of new findings in Japanese                 | 主体（同上）                                                     |
| `command-reference-grade.md`        | 文書単位 grade pipeline のコードのコメント …または旧 rubric の4種別を最大15件再評価する    | up to 15 documents of the 4 kinds: changed, not evaluated, stage incomplete, or old rubric         | up to 15 documents of the 4 kinds that are changed, not evaluated, stage incomplete, or old rubric       | 範囲（4 種別は `--kind all` の型の種類で、選ぶ条件ではない）     |
| `command-reference-deliverables.md` | timeline・build の表・build --only dashboard 未作成カタログを生成します（3 箇所）          | generates the tables and the catalogs not yet created / regenerates … the catalogs not yet created | generates … the tables and the list of catalogs not yet created / … the list of catalogs not yet created | 動作（カタログそのものを作ると読めた。作るのは未作成の一覧）     |
| `command-reference-deliverables.md` | trace specs の設定例 `title`・`purpose`・`out_of_scope`・`context` の行                    | title: "Kinuya Candy Shop: Requirements to Specs (Initial Release)"、Source version など           | title: "Kinuya Candy Shop: Mapping Between Requirements and Specifications (Initial Release)" など       | 整合（本文が「この例から生成した」と書く完成例の英語版と違った） |

設定例は、英語版の `samples/trc-requirements-to-specs-sample.md` の H1、「Purpose and scope」の 2 段落と対象外の表、「Trace premises」の行の名前（`Version of the generation source`）と同じ文面にした。コードブロックの行数と、日本語を含まない行は変えていない。

### 5.3. 訳語の直し

| 文書                         | 原文     | 直す前                         | 直した訳             | 根拠                           |
| ---------------------------- | -------- | ------------------------------ | -------------------- | ------------------------------ |
| `command-reference-grade.md` | 評価結果 | evaluation result(s)（5 箇所） | evaluation record(s) | 用語集（共通）の `englishName` |

### 5.4. 読みやすさだけの直しの件数

| 文書                                | 件数 |
| ----------------------------------- | ---- |
| `command-reference-deliverables.md` | 0    |
| `command-reference-grade.md`        | 6    |

### 5.5. 確かめた結果

- 日本語の残り: 2 件とも、残る日本語はバッククォートの中の値だけである（表の列名・段の名前・`充足`・`未実行`・句読点など）。翻訳標準の「訳さないもの」に従い、英語の説明が添えてある。
- 章の名前: 英語版のある参照先の見出しと照合し、すべて一致した。`waza-guide.md` の “Generation policy of deliverable scaffold” と “Standard verbs for generation”、`schedule-design-guide.md` の “Division of responsibilities with the deliverable catalog”、`ryu-guide.md` の “How to maintain kata”、`cbt-test-code-rulebook.md` の “Test names and contracts”、完成例 `trc-requirements-to-specs-sample.md` の “Purpose and scope”・“Trace premises”・“Gaps”、同じ文書の中の “Selecting targets”・“grade plan”・“Handling of previous findings”・“When the location of a document has changed”・“Old-format settings (deprecated)” である。
- wikilink とリンクの表示名: 英語版のある参照先 12 件の H1 と一致した。
- CLI が出す文言: “Out of scope of this run”・“Verified by another check”・“Generation premises”・“Manual test cases”・“Requirements traceability (requirements to specs)” は、`cli:src/test-docs/messages/en.ts` と `cli:src/trace/messages/en.ts` の文言と一致した。
- 規則の強さ: 必須・禁止・推奨・任意の訳し分けに誤りはなかった。数値・終了コード・オプション・コマンドは原文と同じである。

### 5.6. 決まりの案

2 件の両方にある同じ種類の誤りはなかった。次の 1 件は `command-reference-grade.md` だけで 3 箇所あったもので、ほかの組でも出るなら翻訳標準に足す候補として残す。翻訳標準と用語集は変えていない。

- 翻訳標準の「文体」の「規則・手順」は主語を省いた命令形にすると定める。agent・executor・CLI の動きを述べる文（原文の主語が省かれているもの）は命令形にせず、動く主体を主語に立てる。命令形にすると、読み手への指示と読める。

### 5.7. 原文の側の食い違い

直さずに一覧にする。パスは `cli:docs/ja/specdojo/references/` からの相対パスである。

- `command-reference-deliverables.md` の「test-docs generate」は「旧形式の設定」と章を挙げるが、見出しは「旧形式の設定（非推奨）」である。
- `command-reference-deliverables.md` の「timeline（非推奨）」「build」「build --only dashboard」は「未作成カタログを生成します」と書くが、生成するのは未作成のカタログの一覧である。
- `command-reference-grade.md` の「grade run」は「`agent run` で起動した応答」と書くが、起動するのは agent である。
- `command-reference-grade.md` の「対象の選択」の `--standard-changed` の段落の最後の文「`--changed-only` の判定には使いません」は、何を使わないのかが書かれていない。
- `command-reference-grade.md` の文書単位 grade pipeline のコードのコメント「…または旧 rubric の4種別を」は、4 種別が選ぶ条件にも型の種類にも読める。

### 5.8. 申し送り

- 構造の検査（`cli:tests/docs/specdojo/translations.test.ts`）と Markdown・frontmatter の lint は、親の検証（`cli:test-docs`、`cli:lint-md-changed`、`cli:lint-fm-changed`）に任せた。executor は 2 件に Prettier の確認だけを実行し、通った。用語の警告の一覧は orchestrator が流して見る。
- trace specs の設定例は、別の組が訳した `samples/trc-requirements-to-specs-sample.md` の今の文面に合わせた。その完成例のレビューで文面が変わったら、設定例も合わせ直す。
- 英語版のない参照先は `specdojo:timeline-design-guide` である。表示名 “Guide to Migrating from Timeline” は、英語版ができたときに H1 と照合する。`atc-rulebook` と `trc-requirements-to-tests-rulebook` も英語版がないが、ID をインラインコードで挙げるだけである。
- 「仕様」は用語集（型の記述）では `specification`、「要求」は `need` である。trace と test-docs の節は、CLI の英語の文言（`spec`、`requirement`）と同じ語のままにした。用語の警告に出たときは、この理由で据え置く。
- `command-reference-grade.md` の `cause` の例の `location` の値と、旧い機械的な検査の message は、訳者が英語にしていた（後者は “the Japanese text meaning …” と添えてある）。例示の値であり、日本語を残さない完了条件に合うため、そのままにした。
- 「未作成カタログ」を一覧と訳した直しは、CLI の文言（`cli:src/dashboard/messages/ja.ts` の「未作成のものを列挙します」）を根拠にした。原文に無い語を足した形になるので、原文の側を直すときに合わせて確かめる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cyhr-i18n-docs-and-kata|PJR-CYHR SpecDojo の文書と型を英語化する（英語版 第 2 段）]]
- [[prj-0001:pjr-480w-i18n-cross-agent-review|PJR-480W 直した英語版を、訳した agent と別の種類の agent がレビューする]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:command-reference-deliverables|CLIコマンドリファレンス（成果物と計画）]]
- [[specdojo:command-reference-grade|CLIコマンドリファレンス（grade）]]
